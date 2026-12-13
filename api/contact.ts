const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 3;

function getClientIp(req: { headers: Record<string, string | string[] | undefined> }) {
  const forwarded = req.headers['x-forwarded-for'];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return (value || 'unknown').split(',')[0].trim().slice(0, 80);
}

export default async function handler(
  req: { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> },
  res: { status: (code: number) => { json: (body: unknown) => void }; setHeader: (name: string, value: string) => void },
) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
  const from_name = typeof body.from_name === 'string' ? body.from_name.trim() : '';
  const reply_to = typeof body.reply_to === 'string' ? body.reply_to.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';
  const token = typeof body.token === 'string' ? body.token : '';

  // Silently accept honeypot submissions without sending an email.
  if (website) return res.status(200).json({ success: true });
  if (!from_name || from_name.length > 100 || !reply_to || reply_to.length > 254 || !/^\S+@\S+\.\S+$/.test(reply_to) || !message || message.length > 5000 || !token) {
    return res.status(400).json({ error: 'Please complete all fields and the security check.' });
  }

  // Best-effort per-instance rate limit. For a durable cross-instance limit, use a shared store.
  const ip = getClientIp(req);
  const now = Date.now();
  const recent = (recentSubmissions.get(ip) || []).filter((timestamp) => now - timestamp < WINDOW_MS);
  if (recent.length >= MAX_SUBMISSIONS) {
    return res.status(429).json({ error: 'Too many messages. Please try again in a few minutes.' });
  }
  recent.push(now);
  recentSubmissions.set(ip, recent);

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return res.status(500).json({ error: 'Contact form security is not configured.' });

  try {
    const verificationBody = new URLSearchParams({ secret, response: token, remoteip: ip });
    const verificationResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: verificationBody,
    });
    const verification = await verificationResponse.json() as { success?: boolean; hostname?: string; 'error-codes'?: string[] };
    if (!verification.success || verification.hostname !== 'raghunath-jillella.vercel.app') {
      return res.status(403).json({ error: 'Security verification failed. Please try again.' });
    }

    const serviceId = process.env.EMAILJS_SERVICE_ID;
    const templateId = process.env.EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      return res.status(500).json({ error: 'Email service is not configured.' });
    }

    const emailResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: { from_name, reply_to, message },
      }),
    });
    if (!emailResponse.ok) {
      const detail = await emailResponse.text();
      console.error('EmailJS rejected contact form:', detail);
      return res.status(502).json({ error: 'Your message could not be sent. Please try again later.' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact form API error:', error);
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  }
}



