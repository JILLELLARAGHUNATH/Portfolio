import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Coffee,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Sun,
  ExternalLink,
  Activity,
  Phone,
  Trophy,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react';
import { siGithub } from 'simple-icons';

const siLinkedin = {
  path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.555 20.452h3.564V9H3.555v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z',
};

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '/services' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

function App() {
  const [theme,setTheme]=useState<'dark'|'light'>(()=>{try{return window.localStorage.getItem('raghunath-portfolio-theme')==='light'?'light':'dark'}catch{return 'dark'}});
  const [progress,setProgress]=useState(0);
  const isServicesPage = window.location.pathname.replace(/\/+$/, '') === '/services';
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{window.localStorage.setItem('raghunath-portfolio-theme',theme)}catch{/* local storage is optional */}},[theme]);
  useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?window.scrollY/max*100:0)};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="portfolio-shell min-h-screen overflow-hidden" data-theme={theme}>
      <ScrollProgress progress={progress}/><AmbientBackground/><CustomCursor/>
      <Header theme={theme} onToggleTheme={()=>setTheme(v=>v==='dark'?'light':'dark')}/>
      <main id="main">
        {isServicesPage ? (
          <>
            <Services />
            <Contact servicesPage />
          </>
        ) : (
          <>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Achievements />
            <Skills />
            <Education />
            <Certifications />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      </div>
      <a
        className="coffee-support"
        href="https://buymeacoffee.com/raghunath"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Buy me a coffee — opens my support page in a new tab"
      >
        <span className="coffee-support-icon"><Coffee aria-hidden="true" size={21} /></span>
        <span className="coffee-support-copy">
          <small>SUPPORT MY WORK</small>
          <strong>Buy me a coffee</strong>
        </span>
        <ArrowUpRight className="coffee-support-arrow" aria-hidden="true" size={16} />
      </a>
    </>
  );
}


function BrandIcon({ icon, size = 18 }: { icon: { path: string }; size?: number }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" role="img">
      <path d={icon.path} />
    </svg>
  );
}

function ScrollProgress({progress}:{progress:number}) { return <div className="scroll-progress" aria-hidden="true"><span style={{width:progress+'%'}}/></div>; }
function AmbientBackground() { return <div className="ambient-background" aria-hidden="true"><span/><span/><span/></div>; }
function CustomCursor() {
 const [point,setPoint]=useState({x:-100,y:-100});
 useEffect(()=>{const move=(e:PointerEvent)=>setPoint({x:e.clientX,y:e.clientY});window.addEventListener('pointermove',move);return()=>window.removeEventListener('pointermove',move)},[]);
 return <span className="custom-cursor" style={{transform:'translate3d('+point.x+'px,'+point.y+'px,0)'}} aria-hidden="true"/>;
}
const typingRoles=['Full Stack Developer','Python Developer','Data & Analytics Enthusiast'];
function TypingLine() {
 const roles=typingRoles;
 const [index,setIndex]=useState(0); const [text,setText]=useState('');
 useEffect(()=>{let n=0;let deleting=false;const timer=window.setInterval(()=>{const role=roles[index];if(!deleting){n++;setText(role.slice(0,n));if(n>=role.length)deleting=true}else{n--;setText(role.slice(0,n));if(n<=0){deleting=false;setIndex(v=>(v+1)%roles.length)}}},deleting?55:95);return()=>window.clearInterval(timer)},[index,roles]);
 return <>{text}<span className="typing-caret">|</span></>;
}
function ContactForm({ servicesPage = false }: { servicesPage?: boolean }) {
 const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
 const [feedback, setFeedback] = useState('');

 const submit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  if (status === 'sending') return;

  const form = event.currentTarget;
  const values = new FormData(form);
  const payload = {
   name: String(values.get('name') || '').trim(),
   email: String(values.get('email') || '').trim(),
   phone: String(values.get('phone') || '').trim(),
   role: String(values.get('role') || '').trim(),
   company: String(values.get('company') || '').trim(),
   service: String(values.get('service') || '').trim(),
   budget: String(values.get('budget') || '').trim(),
   message: String(values.get('message') || '').trim(),
   servicesPage,
   website: String(values.get('website') || '').trim(),
  };

  setStatus('sending');
  setFeedback('');

  try {
   const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
   });
   const result = await response.json();

   if (!response.ok || !result.success) {
    throw new Error(result.error || 'Unable to send your message. Please try again.');
   }

   form.reset();
   setStatus('success');
   setFeedback('Thank you! Your message has been sent successfully.');
  } catch (error) {
   setStatus('error');
   setFeedback(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
  }
 };

 return <form className="contact-form" onSubmit={submit}>
  <p className="section-label">Send a message</p>
  <label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name"/></label>
  <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label>
  <label>Phone number{!servicesPage && <span> (optional)</span>}<input name="phone" type="tel" autoComplete="tel" required={servicesPage} maxLength={30} placeholder="+91 98765 43210"/></label>
  {servicesPage && <>
   <label>Your current status<select name="role" required defaultValue=""><option value="" disabled>Select your current status</option><option>Student</option><option>Working professional</option><option>Freelancer</option><option>Business owner / Entrepreneur</option><option>Job seeker</option><option>Other</option></select></label>
   <label>Company / Organization <span>(optional)</span><input name="company" autoComplete="organization" maxLength={150} placeholder="Your company or organization"/></label>
   <label>Service required<select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Website Development</option><option>Business Automation</option><option>Custom Web Applications</option><option>API &amp; System Integration</option><option>Other / Not sure yet</option></select></label>
   <label>Estimated project budget<select name="budget" required defaultValue=""><option value="" disabled>Select a budget range</option><option>Below ₹10,000</option><option>₹10,000 – ₹25,000</option><option>₹25,000 – ₹50,000</option><option>₹50,000 – ₹1,00,000</option><option>Above ₹1,00,000</option><option>Not decided yet</option></select></label>
  </>}
  <label className="contact-message-field">{servicesPage ? 'Project details / Requirements' : 'Message'}<textarea name="message" required rows={4} maxLength={5000} placeholder={servicesPage ? 'Tell me about your project, goals, features and expected timeline...' : 'Write your message here...'}/></label>
  <input className="contact-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
  <button className="button button-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send Message'} <ArrowUpRight size={16}/></button>
  {feedback && <div className={`contact-feedback ${status === 'error' ? 'is-error' : 'is-success'}`} role="status" aria-live="polite">{status === 'success' && <CheckCircle2 size={22} aria-hidden="true"/>}<span>{feedback}</span></div>}
 </form>;
}
function Header({theme,onToggleTheme}:{theme:'dark'|'light';onToggleTheme:()=>void}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isServicesPage = window.location.pathname.replace(/\/+$/, '') === '/services';

  return (
    <header className="site-header sticky top-0 z-50">
      <nav
        aria-label="Main navigation"
        className="container mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <a className="brand-mark" href="/" aria-label="Raghunath Jillella, home">
          <span className="brand-monogram">RJ</span>
          <span className="hidden text-sm font-semibold tracking-wide sm:inline">
            Raghunath Jillella
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <a className="nav-link" href={isServicesPage && item.href === '#contact' ? '#contact' : isServicesPage && item.href.startsWith('#') ? `/${item.href}` : item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="header-actions">
          <button className="theme-toggle" onClick={onToggleTheme} type="button" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
          <a className="header-contact hidden lg:inline-flex" href="/#contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15}/></a>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </nav>

      <div
        className="mobile-navigation lg:hidden"
        hidden={!menuOpen}
        id="mobile-navigation"
      >
        <ul className="container mx-auto max-w-6xl px-5 pb-5 sm:px-8">
          {navigation.map((item) => (
            <li key={item.href}>
              <a
                className="mobile-nav-link"
                href={isServicesPage && item.href === '#contact' ? '#contact' : isServicesPage && item.href.startsWith('#') ? `/${item.href}` : item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-section"
      id="home"
    >
      <div className="hero-grid container mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
        >
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            <TypingLine />
          </p>
          <h1 className="hero-title" id="hero-title">
            Hello, I&apos;m
            <span className="hero-name">Raghunath Jillella.</span>
          </h1>
          <p className="hero-summary">
            Full Stack Developer focused on Python, modern web applications, backend workflows, and data analysis. I enjoy turning practical problems into clear, reliable software.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a className="button button-secondary" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <Briefcase aria-hidden="true" size={15} /> Persevex · Bengaluru, Karnataka, India
            </span>
            <span>
              <GraduationCap aria-hidden="true" size={16} /> Electronics &amp; communication
              engineering background
            </span>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          className="hero-portrait-wrap"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: 0.12 }}
        >
          <div className="portrait-orbit portrait-orbit-one" />
          <div className="portrait-orbit portrait-orbit-two" />
          <div className="hero-portrait">
            <img
              alt="Raghunath Jillella"
              height="400"
              src="/raghunath.jpg"
              width="400"
            />
          </div>
          <div className="portrait-note">
            <span className="portrait-note-icon">
              <UserRound aria-hidden="true" size={17} />
            </span>
            <span>
              <strong>Curious by nature</strong>
              <small>Always learning, always building</small>
            </span>
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>Scroll to explore</span>
        <ArrowDown aria-hidden="true" size={15} />
      </a>
    </section>
  );
}

function SectionHeading({
  id,
  label,
  title,
  description,
}: {
  id: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-label">{label}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        inView || prefersReducedMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 20 }
      }
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      ref={ref}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}

function About() {
  return (
    <section aria-labelledby="about-title" className="section section-light" id="about">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          description="Full Stack Developer at Persevex with an Electronics and Communication Engineering background and a Minor Degree in Quantum Technology. Interested in Python development, web engineering, databases, and data analytics."
          id="about-title"
          label="A little about me"
          title="Engineering perspective. Software curiosity."
        />
        <div className="about-grid">
          <Reveal className="about-copy">
            <h3>Building useful software with an engineering mindset.</h3>
            <p>I am a Full Stack Developer at Persevex with a B.Tech background in Electronics and Communication Engineering and a Minor Degree in Quantum Technology. I work across frontend interfaces, backend functionality, database-driven features, and practical automation.</p>
            <p>My interests include Python development, web application engineering, SQL and data workflows, analytics, and applied engineering projects. I enjoy learning new tools by building end-to-end applications and improving them through testing and iteration.</p>
            <a className="text-link" href="#experience">
              See my experience <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </Reveal>
          <Reveal className="about-facts" delay={0.1}>
            <div className="fact-card">
              <span className="fact-icon">
                <Code2 aria-hidden="true" size={19} />
              </span>
              <div>
                <h3>Software development</h3>
                <p>Python, SQL, and web technologies</p>
              </div>
            </div>
            <div className="fact-card">
              <span className="fact-icon">
                <Briefcase aria-hidden="true" size={19} />
              </span>
              <div>
                <h3>Applied engineering</h3>
                <p>MATLAB image processing and IoT projects</p>
              </div>
            </div>
            <div className="fact-card">
              <span className="fact-icon">
                <GraduationCap aria-hidden="true" size={20} />
              </span>
              <div>
                <h3>Electronics &amp; communication</h3>
                <p>Kalasalingam Academy of Research and Education</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      aria-labelledby="experience-title"
      className="section section-dark"
      id="experience"
    >
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          description="Full-stack application development at Persevex, alongside earlier internship experience."
          id="experience-title"
          label="Experience"
          title="Professional experience."
        />
        <Reveal className="experience-card experience-card-current">
          <div className="experience-date">
            <span className="experience-icon">
              <Briefcase aria-hidden="true" size={21} />
            </span>
            <span>April 2026 — Present</span>
          </div>
          <div className="experience-details">
            <p className="experience-type">Current role · Full stack development</p>
            <h3>Full Stack Developer</h3>
            <p className="experience-company">
              Persevex LLP <span aria-hidden="true">·</span> Bengaluru, Karnataka, India
            </p>
            <ul className="experience-list">
              <li>
                Build and maintain web application features and internal business tools.
              </li>
              <li>
                Develop responsive frontend interfaces, backend functionality, database-driven
                features, and practical data workflows.
              </li>
              <li>
                Implement and validate application features, resolve defects, and improve
                usability and reliability.
              </li>
            </ul>
            <ul aria-label="Technologies and workflows used in this role" className="experience-stack">
              {              [
                'Python',
                'Flask',
                'Node.js',
                'REST APIs',
                'PostgreSQL',
                'Prisma ORM',
                'SQLite',
                'RBAC',
              ].map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal className="experience-card">
          <div className="experience-date">
            <span className="experience-icon">
              <Briefcase aria-hidden="true" size={21} />
            </span>
            <span>May 2024 — July 2024</span>
          </div>
          <div className="experience-details">
            <p className="experience-type">Internship · Image processing</p>
            <h3>
              MATLAB Image Processing Intern
            </h3>
            <p className="experience-company">
              Youngminds Technology Solutions Pvt Ltd
            </p>
            <ul className="experience-list">
              <li>Preprocessed and analyzed weed and crop images.</li>
              <li>Applied segmentation techniques to separate image regions.</li>
              <li>Extracted image features for analysis.</li>
            </ul>
            <a
              className="text-link"
              href="https://drive.google.com/file/d/1pgMv7k1dTSZC5QOWY_6QIR0Pl_B3cSga/view?usp=drive_link"
              rel="noopener noreferrer"
              target="_blank"
            >
              View supporting document <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </Reveal>
        <Reveal className="experience-card">
          <div className="experience-date"><span className="experience-icon"><Briefcase size={21}/></span><span>February 2026</span></div>
          <div className="experience-details">
            <p className="experience-type">Virtual internship · Forage job simulation</p>
            <h3>Product &amp; Data Analysis</h3><p className="experience-company">Citi Services · Forage</p>
            <ul className="experience-list"><li>Completed a virtual job simulation focused on product strategy and data analysis.</li><li>Worked with spreadsheet-based metrics, data interpretation, and visual reporting.</li><li>Prepared findings and recommendations from the simulation tasks.</li></ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type ProjectCategory = 'web' | 'python' | 'engineering' | 'private';

type PublicProject = {
  visibility: 'public';
  title: string;
  category: Exclude<ProjectCategory, 'private'>;
  technologies: string;
  description: string;
  repository?: string;
  image?: string;
  imageAlt?: string;
  icon?: ReactNode;
  features?: string[];
  liveDemo?: string;
};

type PrivateProject = {
  visibility: 'private';
  title: string;
  category: 'private';
  description: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
  features?: string[];
};

type Project = PublicProject | PrivateProject;

const projects: Project[] = [
  {
    visibility: 'private',
    title: 'Automated Offer Letter & Certificate Generation System',
    category: 'private',
    description:
      'Generates offer letters and certificates, with supporting document processing and verification workflows.',
    image: '/project-images/document-workflow.svg',
    imageAlt:
      'Conceptual illustration of a private document workflow, with a document preview, metadata, verification steps, and record statuses; no company data shown.',
    capabilities: [
      'Offer letters',
      'Certificates',
      'Document processing',
      'Verification',
    ],
    features: ['Template-based document generation','Certificate and offer-letter workflows','Document verification support'],
  },
  {
    visibility: 'private',
    title: 'WorkSync – Employee & Attendance Management System',
    category: 'private',
    description:
      'Supports employee records, attendance check-in and check-out, leave management, office settings, role-based access, and database-backed workflows.',
    image: '/project-images/employee-operations.svg',
    imageAlt:
      'Conceptual illustration of a private employee operations dashboard with sample profiles, attendance statuses, and administrative summaries; no company data shown.',
    capabilities: [
      'Employee management',
      'Attendance',
      'Leave management',
      'RBAC',
      'Office settings',
      'Database workflows',
    ],
    features: ['Employee records and team structure','Attendance and leave workflows','Role-based access and office settings'],
  },
  {
    visibility: 'public',
    title: 'Hospital Appointment Scheduler',
    category: 'web',
    technologies: 'Next.js · TypeScript · Tailwind CSS',
    description:
      'A scheduling interface created for a frontend developer challenge, with doctor filters and day and week calendar views.',
    features: ['Doctor selection and filtering','Day and week calendar views','Appointment status display'],
    repository: 'https://github.com/JILLELLARAGHUNATH/Hospital-Scheduler',
    image: '/project-images/hospital-scheduler.svg',
    imageAlt:
      'Interface illustration based on the Hospital Appointment Scheduler project, showing a doctor selector, day calendar, appointment entries, and schedule statuses; not a product screenshot.',
  },
  {
    visibility: 'public',
    title: 'Student Management System',
    category: 'python',
    technologies: 'Python · SQL',
    description:
      'A Python application for managing student records, with create, read, update, and delete operations.',
    features: ['Create, read, update, and delete student records','Structured record storage','Basic record-management workflow'],
    repository: 'https://github.com/JILLELLARAGHUNATH/Student-Management-System-',
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    imageAlt: 'Laptop and programming workspace',
  },
  {
    visibility: 'public',
    title: 'Weed Detection in Crops',
    category: 'engineering',
    technologies: 'MATLAB · Image processing · Machine learning',
    description:
      'An image-processing project exploring segmentation and classification techniques to distinguish weeds from crops.',
    features: ['Image preprocessing','Segmentation of crop and weed regions','Feature extraction for image analysis'],
    repository: 'https://github.com/JILLELLARAGHUNATH/weed-detection',
    image:
      'https://media.istockphoto.com/id/1307187874/photo/rows-of-winter-wheat-in-the-foundation-stage-of-growth-taken-in-the-uk-in-march-on-a-sunny.jpg?s=612x612&w=0&k=20&c=EBMwlqLmG50q3MX630uLEFuwBedA1Z4Ivo7j55bbfUc=',
    imageAlt: 'Rows of crops growing in a field',
  },
  {
    visibility: 'public',
    title: 'Voice-Controlled Autonomous Car',
    category: 'engineering',
    technologies: 'Arduino · IoT sensors',
    description:
      'An Arduino-based project combining voice control with sensor-based obstacle detection.',
    features: ['Voice-command control','Arduino-based movement control','Sensor-assisted obstacle detection'],
    image:
      'https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
    imageAlt: 'Close-up of a modern vehicle',
  },
  {
    visibility: 'public',
    title: 'MyExpenseTracker',
    category: 'web',
    technologies: 'JavaScript · Firebase Authentication · Realtime Database · Chart.js',
    description: 'A mobile-first personal finance app for recording income and expenses, reviewing spending, and synchronizing data across devices.',
    features: ['Google sign-in','Realtime multi-device synchronization','Income and expense tracking','Monthly summaries and charts','Transaction editing, filtering, and PDF export'],
    repository: 'https://github.com/JILLELLARAGHUNATH/MyExpenseTracker',
    liveDemo: 'https://money-my-tracker-app.vercel.app/',
    image: '/project-images/expense-tracker.svg',
    imageAlt: 'Illustrative personal finance dashboard, not a product screenshot',
  },
  {
    visibility: 'public',
    title: 'Calculator Using Tkinter',
    category: 'python',
    technologies: 'Python · Tkinter',
    description:
      'A desktop calculator with common arithmetic operations, percentage calculations, parentheses, and a graphical interface.',
    features: ['Arithmetic and percentage calculations','Parentheses support','Tkinter graphical interface'],
    repository: 'https://github.com/JILLELLARAGHUNATH/Calculator-using-Tkinter',
    image: '/project-images/calculator-tkinter.svg',
    imageAlt:
      'Interface illustration based on the Python Tkinter calculator, showing its desktop window, expression display, clear key, parentheses, percent, and numeric keypad; not a product screenshot.',
  },
];

const projectFilters: { value: 'all' | ProjectCategory; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'web', label: 'Web' },
  { value: 'python', label: 'Python' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'private', label: 'Private / confidential' },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof projectFilters)[number]['value']>('all');
  const [selectedProject,setSelectedProject]=useState<Project|null>(null);
  const visibleProjects = projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter,
  );

  return (
    <section aria-labelledby="projects-title" className="section section-light" id="projects">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          description="Public personal projects alongside clearly identified private company work."
          id="projects-title"
          label="Selected work"
          title="Projects built to solve problems."
        />
        <div aria-label="Filter projects by category" className="project-filters" role="group">
          {projectFilters.map((filter) => {
            const count =
              filter.value === 'all'
                ? projects.length
                : projects.filter((project) => project.category === filter.value).length;

            return (
              <button
                aria-pressed={activeFilter === filter.value}
                className={`project-filter${activeFilter === filter.value ? ' is-active' : ''}`}
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                type="button"
              >
                {filter.label} <span>{count}</span>
              </button>
            );
          })}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} onOpen={()=>setSelectedProject(project)} />
          ))}
        </div>
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={()=>setSelectedProject(null)}/>}
    </section>
  );
}

const achievements = [
  {
    title: '1st Prize – Robotics & Automation Competition',
    organization: 'KARE IEEE Robotics and Automation Society',
    detail: 'First-prize recognition in a robotics and automation competition.',
    icon: <Trophy aria-hidden="true" size={21} />,
  },
  {
    title: 'Secretary – IEEE Signal Processing Society',
    organization: 'Kalasalingam Academy of Research and Education',
    detail:
      'Supported technical workshops and coordinated with faculty and student members.',
    icon: <UsersRound aria-hidden="true" size={21} />,
  },
  { title: 'Student Coordinator – IETE & MATLAB Community', organization: 'Kalasalingam Academy of Research and Education', detail: 'Contributed to student coordination and technical community activities.', icon: <UsersRound aria-hidden="true" size={21}/> },
];

function Achievements() {
  return (
    <section
      aria-labelledby="achievements-title"
      className="section section-light"
      id="achievements"
    >
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          description="Recognition and student leadership."
          id="achievements-title"
          label="Achievements & leadership"
          title="Contributions beyond the classroom."
        />
        <div className="achievement-grid">
          {achievements.map((achievement, index) => (
            <Reveal
              className="achievement-card"
              delay={index * 0.06}
              key={achievement.title}
            >
              <span className="achievement-icon">{achievement.icon}</span>
              <div>
                <h3>{achievement.title}</h3>
                <p className="achievement-organization">{achievement.organization}</p>
                <p>{achievement.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const isPrivate = project.visibility === 'private';

  return (
    <Reveal className="project-card" delay={index * 0.06}>
      <div className={`project-visual ${getProjectVisualClass(project)}`}>
        {project.image ? (
          <img
            alt={project.imageAlt}
            decoding="async"
            height="280"
            loading="lazy"
            src={project.image}
            width="560"
          />
        ) : (
          <div className="project-artwork">
            <span className="project-artwork-glow" />
            {'icon' in project && project.icon}
            <span className="project-artwork-label">{project.category}</span>
          </div>
        )}
        {!isPrivate && (
          <span className="project-category">{project.category}</span>
        )}
        {isPrivate && (
          <span className="project-confidential">Private / Confidential</span>
        )}
      </div>
      <div className="project-content">
        {!isPrivate && (
          <p className="project-technologies">{project.technologies}</p>
        )}
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {isPrivate && (
          <ul aria-label="Project scope" className="project-capabilities">
            {project.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        )}
        <div className="project-card-actions">
          <button className="project-details-button" onClick={onOpen} type="button">View project details <ArrowUpRight size={15}/></button>
          {!isPrivate && project.repository && <a className="project-link project-github-button" href={project.repository} rel="noopener noreferrer" target="_blank"><BrandIcon icon={siGithub} size={16} /> GitHub</a>}
          {!isPrivate && project.liveDemo && <a className="project-link project-github-button" href={project.liveDemo} rel="noopener noreferrer" target="_blank">Live demo <ExternalLink size={14}/></a>}
        </div>
      </div>
    </Reveal>
  );
}

function ProjectModal({project,onClose}:{project:Project;onClose:()=>void}) {
  const isPrivate=project.visibility==='private';
  const features='features' in project ? project.features : project.capabilities;
  useEffect(()=>{const key=(event:KeyboardEvent)=>{if(event.key==='Escape')onClose()};window.addEventListener('keydown',key);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',key);document.body.style.overflow=''}},[onClose]);
  return <div className="project-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
    <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button className="project-modal-close" type="button" onClick={onClose} aria-label="Close project details"><X size={20}/></button>
      <p className="section-label">{isPrivate?'Private / Confidential':'Project overview'}</p><h3 id="project-modal-title">{project.title}</h3><p>{project.description}</p>
      {'technologies' in project && <div className="modal-block"><strong>Technologies</strong><span>{project.technologies}</span></div>}
      <div className="modal-block"><strong>Key features</strong><ul>{features?.map(item=><li key={item}>{item}</li>)}</ul></div>
      {isPrivate?<p className="modal-confidential-note">This project is described at a high level. Source code and internal materials are confidential.</p>:<div className="project-card-actions">{project.repository&&<a className="button button-primary" href={project.repository} target="_blank" rel="noopener noreferrer"><BrandIcon icon={siGithub} size={17} /> Source code</a>}{project.liveDemo&&<a className="button button-secondary modal-demo-link" href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={15}/></a>}</div>}
    </section>
  </div>;
}

function getProjectVisualClass(project: Project) {
  return project.image ? '' : 'project-visual-art';
}

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    icon: <Code2 aria-hidden="true" size={19} />,
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Python', 'REST APIs', 'Flask'],
    icon: <Briefcase aria-hidden="true" size={19} />,
  },
  {
    title: 'Databases',
    skills: ['SQL', 'PostgreSQL', 'Prisma ORM', 'SQLite'],
    icon: <Code2 aria-hidden="true" size={19} />,
  },
  {
    title: 'Authentication',
    skills: ['Role-Based Access Control (RBAC)'],
    icon: <UserRound aria-hidden="true" size={19} />,
  },
  {
    title: 'Data & analytics',
    skills: ['Microsoft Excel', 'Data Analysis', 'Power BI', 'Data Visualization'],
    icon: <Activity aria-hidden="true" size={19} />,
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Vercel', 'npm', 'Vite'],
    icon: <Briefcase aria-hidden="true" size={19} />,
  },
  {
    title: 'Engineering & project experience',
    skills: ['MATLAB', 'Image Processing', 'Arduino', 'IoT sensors'],
    icon: <Briefcase aria-hidden="true" size={19} />,
  },
];

function Skills() {
  return (
    <section aria-labelledby="skills-title" className="section section-dark" id="skills">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          description="Professional tools are separated from technologies demonstrated through personal and engineering projects."
          id="skills-title"
          label="My toolkit"
          title="Skills I put into practice."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card" delay={index * 0.08} key={group.title}>
              <span className="skill-icon">{group.icon}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="skills-note">
          Skills are grouped by professional or project context and are not proficiency ratings.
        </p>
      </div>
    </section>
  );
}

const education = [
  {
    institution: 'Kalasalingam Academy of Research and Education',
    degree: 'Bachelor of Technology in Electronics and Communication Engineering',
    detail: 'CGPA: 7.95',
    year: '2022–2026',
    location: 'Tamil Nadu',
  },
  {
    institution: 'Kalasalingam Academy of Research and Education',
    degree: 'Minor Degree in Quantum Technology',
    year: '2024–2026',
    detail: 'Minor degree',
    location: 'Tamil Nadu',
  },
  {
    institution: 'Deepthi Junior College',
    degree: '12th standard (HSC)',
    year: '2020–2022',
    detail: 'Percentage: 73.40% (734/1000)',
    location: 'Proddatur',
  },
  {
    institution: 'Sarada High School',
    degree: '10th standard (SSC)',
    year: '2019–2020',
    detail: 'CGPA: 10.0',
    location: 'Proddatur',
  },
];

function Education() {
  return (
    <section
      aria-labelledby="education-title"
      className="section section-light"
      id="education"
    >
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          description="B.Tech in Electronics and Communication Engineering, a Minor Degree in Quantum Technology, and school education."
          id="education-title"
          label="Education"
          title="Learning that shapes my work."
        />
        <div className="education-list">
          {education.map((item, index) => (
            <Reveal className="education-card" delay={index * 0.06} key={item.institution + item.degree}>
              <span className="education-icon">
                <GraduationCap aria-hidden="true" size={21} />
              </span>
              <div className="education-copy">
                <p className="education-location">{item.location}</p>
                <h3>{item.institution}</h3>
                <p>{item.degree}</p>
              </div>
              <div className="education-meta">
                <strong>{item.detail}</strong>
                {item.year && <span>{item.year}</span>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const certifications = [
  {
    name: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    link: 'https://www.hackerrank.com/certificates/iframe/be1322f1ba4f',
  },
  {
    name: 'Python',
    issuer: 'MindLuster',
  },
  {
    name: 'Power BI for Beginners',
    issuer: 'Simplilearn',
  },
  { name: 'Data Analytics Job Simulation', issuer: 'Deloitte · Forage' },
  { name: 'Services Job Simulation', issuer: 'Citi · Forage' },
];

function Certifications() {
  return (
    <section
      aria-labelledby="certifications-title"
      className="section section-light section-compact"
      id="certifications"
    >
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="certifications-title"
          label="Certifications"
          title="Courses and credentials."
        />
        <div className="certification-grid">
          {certifications.map((certification, index) => (
            <Reveal
              className="certification-card"
              delay={index * 0.05}
              key={certification.name}
            >
              <span className="certification-icon">
                <Award aria-hidden="true" size={20} />
              </span>
              <span>
                <strong>{certification.name}</strong>
                <small>{certification.issuer}</small>
              </span>
              {certification.link && (
                <a
                  aria-label={`View ${certification.name} certificate`}
                  className="certification-link"
                  href={certification.link}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const serviceItems = [
  { title: 'Website Development', description: 'Responsive websites for portfolios, small businesses, landing pages, and online stores.', points: ['Business and portfolio websites', 'Responsive layouts', 'E-commerce experiences'], icon: <Code2 aria-hidden="true" size={21} /> },
  { title: 'Business Automation', description: 'Practical automations that reduce repetitive work and make everyday processes easier.', points: ['Workflow automation', 'Notifications and reports', 'Data processing tasks'], icon: <Activity aria-hidden="true" size={21} /> },
  { title: 'Custom Web Applications', description: 'Web-based tools tailored to a team’s workflow, with useful dashboards and management features.', points: ['Admin panels and dashboards', 'Employee and task management', 'Database-driven applications'], icon: <Briefcase aria-hidden="true" size={21} /> },
  { title: 'API & System Integration', description: 'Connect applications and services so information can move between systems more smoothly.', points: ['REST API integration', 'Third-party service connections', 'Backend functionality'], icon: <Activity aria-hidden="true" size={21} /> },
];

function Services() {
  return (
    <section aria-labelledby="services-title" className="section section-dark services-page-section" id="services">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading description="Have a website, workflow, or software idea? I can discuss the requirements and explore a practical solution with you." id="services-title" label="Services" title="What I can help you build." />
        <div className="services-grid">
          {serviceItems.map((service, index) => (
            <Reveal className="service-card" delay={index * 0.06} key={service.title}>
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <a className="text-link" href="#contact">Discuss a project <ArrowUpRight aria-hidden="true" size={15} /></a>
            </Reveal>
          ))}
        </div>
        <div className="services-cta">
          <p>Have a project in mind? Share what you need and I’ll get back to you.</p>
          <a className="button button-primary" href="#contact">Start a project <ArrowUpRight aria-hidden="true" size={16} /></a>
        </div>
      </div>
    </section>
  );
}

function Contact({ servicesPage = false }: { servicesPage?: boolean }) {
  return (
    <section aria-labelledby="contact-title" className={`section contact-section${servicesPage ? " services-page-contact" : ""}`} id="contact">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="contact-panel">
          <div>
            <p className="section-label">{servicesPage ? 'Project enquiry' : 'Contact'}</p>
            <h2 id="contact-title">{servicesPage ? 'Tell me about your project.' : 'Have a project or opportunity in mind?'}</h2>
            <p>
              {servicesPage ? 'Share a few details about what you need. I’ll review your enquiry and get back to you.' : <>I&apos;m open to discussing software opportunities, collaborations, and ideas. Reach out using the contact details below.</>}
            </p>
          </div>
          <div className="contact-links">
            <a href="mailto:jillellaraghunath@gmail.com">
              <Mail aria-hidden="true" size={19} />
              <span>jillellaraghunath@gmail.com</span>
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
            <a href="tel:+918309900520">
              <Phone aria-hidden="true" size={18} />
              <span>+91 8309900520</span>
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
            <a
              href="https://github.com/JILLELLARAGHUNATH"
              rel="noopener noreferrer"
              target="_blank"
            >
              <BrandIcon icon={siGithub} size={19} />
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
            <a
              href="https://linkedin.com/in/raghunath-jillella-a69555268"
              rel="noopener noreferrer"
              target="_blank"
            >
              <BrandIcon icon={siLinkedin} size={19} />
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
          <ContactForm servicesPage={servicesPage} />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <a className="brand-mark footer-brand" href="#home">
          <span className="brand-monogram">RJ</span>
          <span>Raghunath Jillella</span>
        </a>
        <p>© {new Date().getFullYear()} Raghunath Jillella</p>
        <a className="back-to-top" href="/">Back to top <ArrowUpRight aria-hidden="true" size={14}/></a>
        <span className="footer-social-links"><a href="https://github.com/JILLELLARAGHUNATH" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><BrandIcon icon={siGithub} size={17} /></a><a href="https://www.linkedin.com/in/raghunath-jillella-a69555268/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><BrandIcon icon={siLinkedin} size={17} /></a></span>
      </div>
    </footer>
  );
}

export default App;
