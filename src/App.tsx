import { FormEvent, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Camera,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from "lucide-react";

const phoneDisplay = "(555) 013-2743";
const phoneHref = "+15550132743";

const services = [
  {
    title: "Roof Inspections",
    copy: "A clear condition check with photos, priority recommendations, and practical next steps.",
  },
  {
    title: "Roof Repair",
    copy: "Leak tracing, flashing repair, missing shingles, ventilation concerns, and storm-related damage.",
  },
  {
    title: "Roof Replacement",
    copy: "Straightforward options for materials, schedule, protection, cleanup, and warranty review.",
  },
  {
    title: "Storm Response",
    copy: "Emergency tarping, damage documentation, and careful insurance-claim support without approval guarantees.",
  },
  {
    title: "Gutters",
    copy: "Gutter repair, replacement, and drainage improvements to protect fascia, siding, and foundations.",
  },
  {
    title: "Light Commercial",
    copy: "Practical roof maintenance and repair planning for small offices, retail, and local properties.",
  },
];

const chatAnswers: Record<string, string> = {
  "Do I need a repair or replacement?":
    "Start with an inspection. A demo workflow like this would collect roof age, leak history, and photos, then route the lead for a clear recommendation.",
  "Can you inspect storm damage?":
    "Yes. The site would encourage a photo-documented inspection and explain that claim outcomes depend on the carrier and policy.",
  "Do you offer emergency tarping?":
    "For active leaks, the next step is to call. The request form can capture details, but urgent roof protection should be handled by phone.",
  "How soon can I schedule an inspection?":
    "A live version could show available inspection windows and send the office an instant lead notification.",
  "Do you offer financing?":
    "Financing may be available in a real build. This demo avoids promising terms and routes visitors to ask about options.",
};

function LeadForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setStatus("success");
    event.currentTarget.reset();
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Roofing need
        <select name="service" defaultValue="" required>
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <label className="full">
        What is happening?
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about leaks, missing shingles, roof age, or storm damage."
        />
      </label>
      <p className="form-note full">
        Demonstration form only. No request is sent to a real roofing company.
      </p>
      <button className="button primary full" type="submit">
        Request a Free Roof Inspection
      </button>
      {status === "success" && (
        <p className="success full" role="status">
          Demo success: a live site would notify the office and send a follow-up
          message to this lead.
        </p>
      )}
    </form>
  );
}

function Chatbot() {
  const questions = useMemo(() => Object.keys(chatAnswers), []);
  const [open, setOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(questions[0]);

  return (
    <div className="chat-shell">
      {open && (
        <aside className="chat-panel" aria-label="Demo roofing assistant">
          <div className="chat-head">
            <div>
              <strong>Roofing Assistant Demo</strong>
              <span>Scripted guidance, not a live employee.</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close demo assistant">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <p>
            Hi, I can help you request an inspection, understand repair options,
            or decide when to call.
          </p>
          <div className="quick-list" aria-label="Roofing quick questions">
            {questions.map((question) => (
              <button
                key={question}
                type="button"
                className={question === activeQuestion ? "active" : ""}
                onClick={() => setActiveQuestion(question)}
              >
                {question}
              </button>
            ))}
          </div>
          <div className="chat-answer" role="status">
            {chatAnswers[activeQuestion]}
          </div>
        </aside>
      )}
      <button
        className="chat-trigger"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <MessageCircle size={20} aria-hidden="true" />
        Roof Help
      </button>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Summit Shield Roofing home">
          <span className="brand-mark">SS</span>
          <span>
            <strong>Summit Shield</strong>
            <small>Roofing Demo</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((current) => !current)}
        >
          Menu
        </button>
        <nav id="site-nav" className={menuOpen ? "open" : ""} aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#storm">Storm Damage</a>
          <a href="#process">Process</a>
          <a href="#areas">Service Areas</a>
          <a href="#estimate">Estimate</a>
        </nav>
        <a className="header-call" href={`tel:${phoneHref}`}>
          <Phone size={18} aria-hidden="true" />
          {phoneDisplay}
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Residential and light-commercial roofing</p>
            <h1>Protect Your Home With a Roof Built to Last</h1>
            <p>
              From urgent repairs to complete replacements, get clear
              recommendations and a straightforward path to protecting your
              property.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#estimate">
                Request a Free Roof Inspection
              </a>
              <a className="button secondary" href={`tel:${phoneHref}`}>
                Call for Roof Help
              </a>
            </div>
            <div className="hero-proof" aria-label="Roofing trust points">
              <span>
                <Camera size={16} aria-hidden="true" /> Photo documentation
              </span>
              <span>
                <ShieldCheck size={16} aria-hidden="true" /> Workmanship process
              </span>
              <span>
                <Clock size={16} aria-hidden="true" /> Emergency response
              </span>
            </div>
          </div>
          <div className="hero-image" aria-label="Roof inspection demo image" />
        </section>

        <section className="trust-strip" aria-label="Website conversion features">
          {[
            "Free inspection request",
            "Instant lead notification",
            "Mobile click-to-call",
            "Demo AI roof assistant",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <section className="section section-tight" id="services">
          <div className="section-heading">
            <p className="eyebrow">Roofing Services</p>
            <h2>Clear roof help before small problems become expensive ones.</h2>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <Home size={22} aria-hidden="true" />
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="storm-band" id="storm">
          <div>
            <p className="eyebrow">Storm Damage</p>
            <h2>Document first. Decide with clarity.</h2>
            <p>
              Summit Shield presents storm inspections as a careful
              documentation process. A real team could help homeowners organize
              photos, notes, and repair options without promising insurance
              outcomes.
            </p>
          </div>
          <ul>
            <li>Emergency tarping requests for active roof leaks.</li>
            <li>Photo notes homeowners can reference after the visit.</li>
            <li>Repair-vs-replacement explanation written in plain language.</li>
          </ul>
        </section>

        <section className="section split" id="process">
          <div>
            <p className="eyebrow">The Process</p>
            <h2>A roofing estimate flow that reduces phone tag.</h2>
            <p>
              The Backend Brilliance conversion system gives homeowners a simple
              path from concern to scheduled inspection, while the business gets
              enough detail to respond quickly.
            </p>
            <a className="text-link" href="#estimate">
              Start an inspection request <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="steps">
            {[
              ["Request", "Homeowner submits roof concern, photos, and preferred timing."],
              ["Inspect", "Team documents roof condition and explains practical options."],
              ["Estimate", "Homeowner receives a clear scope, cleanup plan, and next steps."],
              ["Follow up", "Automated reminders keep interested leads from going cold."],
            ].map(([title, copy], index) => (
              <article key={title}>
                <span>{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section proof-section">
          <div className="section-heading">
            <p className="eyebrow">Sample Customer Stories</p>
            <h2>Trust copy that feels specific without pretending to be real.</h2>
            <p>Testimonials below are fictional demonstration content.</p>
          </div>
          <div className="review-grid">
            {[
              ["The inspection photos made it easy to understand what mattered first.", "Sample homeowner"],
              ["The estimate request was simple, and the follow-up felt organized.", "Sample property owner"],
              ["I knew exactly what would happen before the crew arrived.", "Sample customer"],
            ].map(([quote, name]) => (
              <article className="review-card" key={quote}>
                <div className="stars" aria-label="Sample five-star rating">
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                </div>
                <p>"{quote}"</p>
                <strong>{name}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section areas" id="areas">
          <div>
            <p className="eyebrow">Service Areas</p>
            <h2>Built for local visibility without pretending to be a real address.</h2>
            <p>
              This demo uses fictional service areas to show how a roofing site
              can support local SEO and neighborhood-specific landing paths.
            </p>
          </div>
          <div className="area-card">
            <MapPin aria-hidden="true" />
            <p>
              Demo City, North Ridge, Pine Hollow, Lakeside, and nearby
              residential communities.
            </p>
          </div>
        </section>

        <section className="section form-section" id="estimate">
          <div>
            <p className="eyebrow">Inspection Request</p>
            <h2>Make the next step obvious from any device.</h2>
            <p>
              The short form captures the details a roofing office needs without
              creating friction. A live version could route the request to a CRM,
              text the office, and send a confirmation message.
            </p>
            <div className="mini-list">
              <span>
                <Search size={16} aria-hidden="true" /> Roof concern
              </span>
              <span>
                <CalendarCheck size={16} aria-hidden="true" /> Preferred timing
              </span>
              <span>
                <Send size={16} aria-hidden="true" /> Follow-up automation
              </span>
            </div>
          </div>
          <LeadForm />
        </section>

        <section className="section faq">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>Questions homeowners ask before calling a roofer.</h2>
          </div>
          <div className="faq-list">
            {[
              ["How do I know if I need roof repair or replacement?", "A roof inspection is the safest starting point. Age, leak location, storm history, decking condition, and material wear all affect the recommendation."],
              ["Can this demo process support emergency requests?", "Yes. The call CTA stays visible, and the form copy explains that urgent active leaks should be handled by phone."],
              ["Do you guarantee insurance approval?", "No. This demo intentionally avoids claim guarantees. A real contractor can document roof conditions and explain repair options."],
              ["Can homeowners ask about financing?", "Yes. Financing can be presented as something to discuss without inventing terms or guaranteeing approval."],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <h2>Ready to turn roof concerns into inspection requests?</h2>
          <p>
            This demo shows how clear messaging, mobile CTAs, and follow-up
            automation can help a roofing company capture more serious leads.
          </p>
          <a className="button primary" href="#estimate">
            Request a Free Roof Inspection
          </a>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>Summit Shield Roofing</strong>
          <p>Fictional roofing contractor demo. {phoneDisplay} · Demo City, ST 00000</p>
        </div>
        <p className="disclaimer">
          This is a demonstration website created by Backend Brilliance. The
          business name, testimonials, contact details, and service information
          shown are fictional and provided for illustrative purposes.
        </p>
      </footer>

      <a className="mobile-call" href={`tel:${phoneHref}`}>
        <Phone size={18} aria-hidden="true" />
        Call Now
      </a>
      <Chatbot />
    </div>
  );
}

export default App;
