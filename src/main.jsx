import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Droplets,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Snowflake,
  Sprout,
  Tractor,
  X,
} from 'lucide-react';
import './styles.css';

const business = {
  name: 'Kirkham Contracting LTD',
  address: '2951 P G Graves Lane',
  phone: '513-239-3939',
  owner: 'Ryan Kirkham',
  areas: ['Florence', 'Cincinnati', 'Dayton', 'Columbus'],
};

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const services = [
  {
    title: 'Landscape Maintenance',
    icon: Tractor,
    text: 'Recurring mowing, edging, pruning, cleanup, and bed care for commercial sites that need a consistently maintained exterior.',
  },
  {
    title: 'Turf & Lawn Care',
    icon: Leaf,
    text: 'Fertilization, weed control, aeration, dethatching, and pest-related turf support planned around site conditions and seasonality.',
  },
  {
    title: 'Landscape Enhancements',
    icon: Sprout,
    text: 'Mulch, ground cover, seasonal color, plantings, ornamental trees, shrubs, and practical upgrades that improve curb appeal.',
  },
  {
    title: 'Seasonal & Portfolio Support',
    icon: Snowflake,
    text: 'Snow removal, storm response, and multi-location coordination for managers responsible for more than one property.',
  },
];

const serviceGroups = [
  {
    title: 'Landscape Maintenance',
    icon: Tractor,
    text: 'Routine exterior maintenance for commercial properties where presentation, access, and schedule reliability matter.',
    items: ['Mowing & edging', 'Pruning shrubs', 'Cleanup', 'Mulch & ground cover'],
  },
  {
    title: 'Landscape Improvements',
    icon: Sprout,
    text: 'Targeted improvements that refresh entrances, beds, common areas, and high-visibility property edges.',
    items: [
      'Seasonal color & flowers',
      'Ornamental trees & shrubs',
      'Tree installation & maintenance',
      'Hardscape',
    ],
  },
  {
    title: 'Lawn Care',
    icon: Leaf,
    text: 'Turf programs built around commercial site conditions, budget priorities, and the level of finish the property requires.',
    items: ['Fertilization', 'Pest control', 'Weed control', 'Aeration & dethatching'],
  },
  {
    title: 'Irrigation & Water Management',
    icon: Droplets,
    text: 'Irrigation support that helps protect landscape investment while keeping water use and site expectations in view.',
    items: ['Irrigation repair & maintenance', 'Irrigation installation', 'Xeriscaping'],
  },
  {
    title: 'Snow, Storm & Seasonal Response',
    icon: Snowflake,
    text: 'Seasonal planning for properties that need exterior support beyond warm-weather landscape maintenance.',
    items: ['Snow removal', 'Storm response', 'Seasonal cleanup'],
  },
  {
    title: 'Multi-Location / Portfolio Support',
    icon: Building2,
    text: 'Coordinated commercial maintenance for property managers, HOAs, retail centers, industrial sites, and regional portfolios.',
    items: ['Portfolio scheduling', 'Site-by-site scopes', 'Commercial reporting', 'Regional coordination'],
  },
];

const proofPoints = [
  { value: '4', label: 'Core service markets' },
  { value: 'Commercial', label: 'Property-first maintenance' },
  { value: 'Optional', label: 'SMS updates by consent only' },
];

const serviceAreas = [
  {
    name: 'Florence',
    text: 'Northern Kentucky commercial sites, retail corridors, and property portfolios needing consistent curb appeal.',
  },
  {
    name: 'Cincinnati',
    text: 'Urban and suburban business properties with recurring lawn care, cleanup, and grounds maintenance needs.',
  },
  {
    name: 'Dayton',
    text: 'Regional facilities and managed properties that benefit from scheduled exterior maintenance planning.',
  },
  {
    name: 'Columbus',
    text: 'Expanding service support for commercial clients coordinating multi-market property care.',
  },
];

const propertyTypes = [
  'Commercial offices',
  'Retail centers',
  'HOA and multifamily communities',
  'Medical and professional campuses',
  'Industrial and warehouse sites',
  'Municipal and institutional grounds',
];

function getRoute() {
  const path = window.location.pathname;
  if (['/services', '/about', '/contact', '/privacy', '/terms'].includes(path)) {
    return path;
  }
  return '/';
}

function App() {
  const [route, setRoute] = useState(getRoute());
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setRoute(path);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  React.useEffect(() => {
    const onPopState = () => setRoute(getRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const page = useMemo(() => {
    switch (route) {
      case '/services':
        return <ServicesPage navigate={navigate} />;
      case '/about':
        return <AboutPage navigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/privacy':
        return <PrivacyPage />;
      case '/terms':
        return <TermsPage />;
      default:
        return <HomePage navigate={navigate} />;
    }
  }, [route]);

  return (
    <>
      <Header
        route={route}
        navigate={navigate}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <main>{page}</main>
      <Footer navigate={navigate} />
    </>
  );
}

function Header({ route, navigate, menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={(event) => handleLink(event, '/', navigate)}>
        <span className="brand-mark">KC</span>
        <span>
          <strong>{business.name}</strong>
          <small>Commercial Grounds Maintenance</small>
        </span>
      </a>
      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.path}
            className={route === item.path ? 'active' : ''}
            href={item.path}
            onClick={(event) => handleLink(event, item.path, navigate)}
          >
            {item.label}
          </a>
        ))}
        <a className="nav-phone" href={`tel:${business.phone.replaceAll('-', '')}`}>
          <Phone size={17} />
          {business.phone}
        </a>
      </nav>
    </header>
  );
}

function HomePage({ navigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Kirkham Contracting LTD</p>
          <h1>Commercial grounds maintenance with local accountability.</h1>
          <p className="hero-copy">
            Lawn care, landscape maintenance, and exterior property support for business sites
            across Florence, Cincinnati, Dayton, and Columbus. Call {business.phone} to discuss a
            property walk-through.
          </p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={() => navigate('/contact')}>
              Request service
              <ArrowRight size={18} />
            </button>
            <a className="secondary-button" href={`tel:${business.phone.replaceAll('-', '')}`}>
              <Phone size={18} />
              Call {business.phone}
            </a>
          </div>
          <div className="proof-row" aria-label="Kirkham Contracting LTD highlights">
            {proofPoints.map((point) => (
              <div key={point.label}>
                <strong>{point.value}</strong>
                <span>{point.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-panel" aria-label="Commercial property teams served">
          <div className="hero-trust-panel">
            <div className="hero-trust-heading">
              <p className="eyebrow">Commercial client focus</p>
              <h2>Built for commercial property teams</h2>
              <p>
                Kirkham Contracting LTD supports property managers, facility teams, and ownership
                groups with reliable, scalable grounds maintenance.
              </p>
            </div>
            <div className="hero-client-grid">
              <article className="hero-client-card">
                <Building2 size={24} />
                <h3>HOAs & Apartment Communities</h3>
                <p>Consistent curb appeal and safe, well-maintained common areas for residents and visitors.</p>
              </article>
              <article className="hero-client-card">
                <ClipboardCheck size={24} />
                <h3>Retail & Office Properties</h3>
                <p>Professional landscape presentation that reflects your brand and supports tenant satisfaction.</p>
              </article>
              <article className="hero-client-card">
                <ShieldCheck size={24} />
                <h3>Industrial & Multi-Location Portfolios</h3>
                <p>Scalable service plans and dependable coordination across one or multiple properties.</p>
              </article>
            </div>
            <div className="hero-market-pill">
              <MapPin size={18} />
              Florence - Cincinnati - Dayton - Columbus
            </div>
          </div>
        </div>
      </section>
      <ServicesOverview navigate={navigate} />
      <TrustSection />
      <ServiceAreaSection />
      <CtaSection navigate={navigate} />
    </>
  );
}

function ServicesOverview({ navigate }) {
  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>Exterior maintenance built for commercial properties.</h2>
        <p>
          Kirkham Contracting LTD supports property managers, business owners, and facility teams with
          reliable service plans that can scale by property type and season.
        </p>
      </div>
      <div className="card-grid">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article className="service-card" key={service.title}>
              <Icon size={30} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          );
        })}
      </div>
      <div className="section-action">
        <button className="text-button" type="button" onClick={() => navigate('/services')}>
          View all services
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}

function TrustSection() {
  const items = [
    {
      icon: ClipboardCheck,
      title: 'Scope-first proposals',
      text: 'Service needs are reviewed by property, schedule, access requirements, and seasonal expectations.',
    },
    {
      icon: Clock,
      title: 'Responsive communication',
      text: 'Clients can request updates by phone, email, or optional SMS when they choose to receive texts.',
    },
    {
      icon: Building2,
      title: 'Commercial property focus',
      text: 'The site, copy, and workflow are designed for real local service operations, not corporate brand confusion.',
    },
  ];

  return (
    <section className="section band">
      <div className="split">
        <div>
          <p className="eyebrow">Why property teams call</p>
          <h2>Professional maintenance without overcomplicated handoffs.</h2>
          <p>
            From first estimate through recurring service, Kirkham Contracting LTD keeps the work tied
            to site conditions and straightforward client communication.
          </p>
        </div>
        <div className="trust-list">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article className="trust-item" key={item.title}>
                <Icon size={26} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceAreaSection() {
  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">Service areas</p>
        <h2>Four markets, one clear point of contact.</h2>
        <p>
          Kirkham Contracting LTD is positioned for commercial properties that need consistent exterior
          maintenance across Northern Kentucky and Ohio business corridors.
        </p>
      </div>
      <div className="area-grid">
        {serviceAreas.map((area) => (
          <div className="area-card" key={area.name}>
            <MapPin size={21} />
            <div>
              <strong>{area.name}</strong>
              <span>{area.text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaSection({ navigate }) {
  return (
    <section className="cta-section">
      <div>
        <p className="eyebrow">Ready to review your property?</p>
        <h2>Request a commercial landscaping estimate.</h2>
        <p>
          Share your property details online or call {business.phone}. SMS updates are optional and
          require separate consent on the contact form.
        </p>
      </div>
      <div className="cta-actions">
        <a className="secondary-button" href={`tel:${business.phone.replaceAll('-', '')}`}>
          <Phone size={18} />
          {business.phone}
        </a>
        <button className="primary-button" type="button" onClick={() => navigate('/contact')}>
          Start a request
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

function ServicesPage({ navigate }) {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Commercial lawn care and grounds maintenance services."
        text="Flexible exterior maintenance plans for property managers, facility teams, and local business owners who need responsive communication and practical site care."
      />
      <section className="section">
        <div className="detail-grid">
          {serviceGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article className="detail-card" key={group.title}>
                <div className="detail-card-top">
                  <Icon size={28} />
                  <h2>{group.title}</h2>
                </div>
                <p>{group.text}</p>
                <div className="subservice-list" aria-label={`${group.title} services`}>
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section services-note-section">
        <div className="services-note">
          <ShieldCheck size={28} />
          <div>
            <p className="eyebrow">Commercial scope planning</p>
            <h2>Built around property type, frequency, and access needs.</h2>
            <p>
              Kirkham Contracting LTD can shape service plans for property managers, HOAs, retail
              centers, industrial sites, and multi-location portfolios. The goal is clear scope,
              practical scheduling, and direct communication before crews arrive.
            </p>
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="section-heading">
          <p className="eyebrow">Property types</p>
          <h2>Built for business-facing sites.</h2>
        </div>
        <div className="pill-grid">
          {propertyTypes.map((type) => (
            <span key={type}>{type}</span>
          ))}
        </div>
      </section>
      <CtaSection navigate={navigate} />
    </>
  );
}

function AboutPage({ navigate }) {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A local contracting company focused on dependable exterior property care."
        text={`${business.name} is led by ${business.owner} and provides commercial landscaping and grounds maintenance support for clients across Florence, Cincinnati, Dayton, and Columbus.`}
      />
      <section className="section">
        <div className="split">
          <div className="identity-panel">
            <span className="brand-mark large">KC</span>
            <h2>Kirkham Contracting LTD</h2>
            <p>{business.address}</p>
            <a href={`tel:${business.phone.replaceAll('-', '')}`}>
              <Phone size={18} />
              {business.phone}
            </a>
            <div className="identity-list">
              <span>Commercial landscaping</span>
              <span>Grounds maintenance</span>
              <span>Regional service coordination</span>
            </div>
          </div>
          <div>
            <p className="eyebrow">Our approach</p>
            <h2>Clear scopes, accountable communication, and practical service plans.</h2>
            <p>
              Commercial properties need consistent presentation and a contractor who understands that
              landscaping is part of the customer, tenant, and employee experience. Kirkham Contracting
              LTD keeps the process straightforward: understand the property, define the work, schedule
              the service, and communicate when needs change.
            </p>
            <p>
              Kirkham Contracting LTD is an independent local business. This website does not claim
              ownership of any national franchise or third-party brand identity.
            </p>
            <div className="about-callout">
              <CheckCircle2 size={22} />
              <span>
                For direct service questions, call {business.phone}. Text updates are only used when a
                customer chooses the optional SMS consent on the contact form.
              </span>
            </div>
            <button className="primary-button" type="button" onClick={() => navigate('/contact')}>
              Contact our team
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request commercial landscaping service."
        text={`Send the details below or call ${business.phone}. The form is frontend-only for this first demo.`}
      />
      <section className="section contact-layout">
        <aside className="contact-panel">
          <h2>Business contact</h2>
          <div className="contact-methods">
            <a className="contact-phone" href={`tel:${business.phone.replaceAll('-', '')}`}>
              <Phone size={20} />
              <span>
                <small>Call Kirkham Contracting LTD</small>
                {business.phone}
              </span>
            </a>
            <a href="mailto:info@kirkhamcontracting.example">
              <Mail size={19} />
              info@kirkhamcontracting.example
            </a>
            <p>
              <MapPin size={19} />
              {business.address}
            </p>
          </div>
          <div className="sms-note">
            <MessageSquareText size={22} />
            <p>
              SMS updates are optional. You can submit this form without agreeing to receive text
              messages.
            </p>
          </div>
          <div className="contact-market-list">
            <strong>Primary service areas</strong>
            <span>{business.areas.join(' / ')}</span>
          </div>
        </aside>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="form-grid">
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              Company/property name
              <input name="company" type="text" autoComplete="organization" />
            </label>
          </div>
          <label>
            Service needed
            <select name="service" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {serviceGroups.map((service) => (
                <option value={service.title} key={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Other">Other commercial landscaping need</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Tell us about the property, location, schedule, or maintenance issue."
              required
            />
          </label>
          <label className="checkbox-label">
            <input name="smsConsent" type="checkbox" />
            <span>
              <strong>Optional SMS consent: </strong>
              I agree to receive optional SMS messages from Kirkham Contracting LTD about my service
              request, scheduling, estimates, and property updates. Message frequency may vary. Message
              and data rates may apply. Reply STOP to opt out and HELP for help. SMS consent is not
              shared with third parties or affiliates for marketing purposes. Consent to receive SMS is
              not required as a condition of purchasing services. See our{' '}
              <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms & Conditions</a>.
            </span>
          </label>
          <button className="primary-button" type="submit">
            Submit request
            <ArrowRight size={18} />
          </button>
          {submitted && (
            <div className="success-message" role="status">
              <CheckCircle2 size={21} />
              Thank you. Your request has been prepared locally for this demo. You did not need to opt
              in to SMS to submit the form.
            </div>
          )}
        </form>
      </section>
    </>
  );
}

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Policy"
        title="How Kirkham Contracting LTD handles contact information."
        text="This policy describes how information submitted through this website may be used for service communication."
      />
      <LegalContent type="privacy" />
    </>
  );
}

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms & Conditions"
        title="Website and SMS terms for Kirkham Contracting LTD."
        text="These terms explain website use, service communications, and optional SMS messaging disclosures."
      />
      <LegalContent type="terms" />
    </>
  );
}

function LegalContent({ type }) {
  const isPrivacy = type === 'privacy';
  return (
    <section className="section legal">
      <div className="legal-card">
      <p className="updated">Last updated: May 13, 2026</p>
      {isPrivacy ? (
        <>
          <h2>Information we collect</h2>
          <p>
            Kirkham Contracting LTD may collect information you choose to submit through this website,
            including your name, email address, phone number, company or property name, service needs,
            and message details.
          </p>
          <h2>How information is used</h2>
          <p>
            We use submitted information to respond to inquiries, prepare estimates, coordinate service,
            provide customer support, and communicate about active or requested property maintenance work.
          </p>
          <h2>SMS consent and sharing</h2>
          <p>
            If you choose to opt in to SMS messages, Kirkham Contracting LTD may send texts related to
            your service request, scheduling, estimates, and property updates. Message frequency may
            vary. Message and data rates may apply. Reply STOP to opt out. Reply HELP for help.
          </p>
          <p>
            SMS consent is not shared with third parties or affiliates for marketing purposes. Consent
            to receive SMS is not required as a condition of purchasing services.
          </p>
          <h2>Data sharing</h2>
          <p>
            We do not sell personal information. We may share information with service providers only
            when needed to operate the website, manage communications, or support requested services.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about this Privacy Policy may be directed to Kirkham Contracting LTD at{' '}
            <a href={`tel:${business.phone.replaceAll('-', '')}`}>{business.phone}</a> or mailed to{' '}
            {business.address}.
          </p>
        </>
      ) : (
        <>
          <h2>Website use</h2>
          <p>
            This website provides general information about Kirkham Contracting LTD and its commercial
            landscaping, lawn care, and grounds maintenance services. Website content does not create a
            service agreement until a written scope or estimate is accepted.
          </p>
          <h2>Service requests</h2>
          <p>
            Submitting a contact form does not guarantee service availability, pricing, scheduling, or
            acceptance of a project. Kirkham Contracting LTD may review property details before providing
            an estimate or service plan.
          </p>
          <h2>SMS terms</h2>
          <p>
            By checking the optional SMS consent box on the contact form, you agree to receive SMS
            messages from Kirkham Contracting LTD related to your service request, scheduling, estimates,
            and property updates. Message frequency may vary. Message and data rates may apply.
          </p>
          <p>
            Reply STOP to opt out of SMS messages. Reply HELP for help. SMS consent is not shared with
            third parties or affiliates for marketing purposes. Consent to receive SMS is not required
            as a condition of purchasing services.
          </p>
          <h2>Independent business identity</h2>
          <p>
            Kirkham Contracting LTD is presented as its own local business. This website does not claim
            ownership of third-party franchise systems, national brands, trademarks, or corporate
            materials.
          </p>
          <h2>Contact</h2>
          <p>
            For questions about these terms, contact Kirkham Contracting LTD at{' '}
            <a href={`tel:${business.phone.replaceAll('-', '')}`}>{business.phone}</a> or {business.address}.
          </p>
        </>
      )}
      </div>
    </section>
  );
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div>
        <a className="brand footer-brand" href="/" onClick={(event) => handleLink(event, '/', navigate)}>
          <span className="brand-mark">KC</span>
          <span>
            <strong>{business.name}</strong>
            <small>Commercial Landscaping & Lawn Care</small>
          </span>
        </a>
        <p>
          Independent local contractor serving Florence, Cincinnati, Dayton, and Columbus commercial
          properties. Call {business.phone} for service requests.
        </p>
      </div>
      <div className="footer-links">
        {navItems.map((item) => (
          <a key={item.path} href={item.path} onClick={(event) => handleLink(event, item.path, navigate)}>
            {item.label}
          </a>
        ))}
        <a href="/privacy" onClick={(event) => handleLink(event, '/privacy', navigate)}>
          Privacy Policy
        </a>
        <a href="/terms" onClick={(event) => handleLink(event, '/terms', navigate)}>
          Terms & Conditions
        </a>
      </div>
      <div className="footer-contact">
        <span>{business.address}</span>
        <a href={`tel:${business.phone.replaceAll('-', '')}`}>{business.phone}</a>
        <span>Owner/contact: {business.owner}</span>
      </div>
    </footer>
  );
}

function handleLink(event, path, navigate) {
  event.preventDefault();
  navigate(path);
}

createRoot(document.getElementById('root')).render(<App />);
