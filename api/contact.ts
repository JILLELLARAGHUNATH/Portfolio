type ApiRequest = {
  method?: string;
  body?: unknown;
};

type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!appsScriptUrl) {
    return res.status(500).json({ success: false, error: 'Contact form is not configured yet.' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  const data = body as Record<string, unknown>;
  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const phone = String(data.phone || '').trim();
  const role = String(data.role || '').trim();
  const servicesPage = data.servicesPage === true;
  const company = String(data.company || '').trim();
  const service = String(data.service || '').trim();
  const budget = String(data.budget || '').trim();
  const message = String(data.message || '').trim();
  const website = String(data.website || '').trim();

  if (website) {
    return res.status(200).json({ success: true });
  }

  if (
    !name || !email || !message ||
    (servicesPage && (!phone || !role || !service || !budget)) ||
    name.length > 100 || email.length > 254 ||
    phone.length > 30 || role.length > 100 || company.length > 150 || service.length > 100 || budget.length > 100 || message.length > 5000 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({ success: false, error: 'Please check your name, email and message.' });
  }

  try {
    const upstream = await fetch(appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ name, email, phone, role, company, service, budget, message, website }),
      redirect: 'follow',
    });

    const resultText = await upstream.text();
    let result: { success?: boolean; error?: string };
    try {
      result = JSON.parse(resultText);
    } catch {
      throw new Error('The response from Google Sheets could not be verified.');
    }

    if (!upstream.ok || !result.success) {
      throw new Error(result.error || 'Google Sheets did not confirm the submission.');
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({ success: false, error: 'Unable to save your message right now. Please try again.' });
  }
}
