import Image from "next/image";
import type { ReactNode } from "react";
import ActivityToast from "./components/activity-toast";
import CeoCard from "./components/ceo-card";
import CursorTrail from "./components/cursor-trail";
import MarketingComparison from "./components/marketing-comparison";
import ServiceCarousel from "./components/service-carousel";
import SaveContactButton from "./components/save-contact-button";
import CursorGlowWord from "./components/cursor-glow-word";
import IndustriesDeck from "./components/industries-deck";
import ConfettiCanvas from "./components/confetti-canvas";
import FrameworkScroll from "./components/framework-scroll";
import AnimatedCtaText from "./components/animated-cta-text";
import ClientSpotlightCarousel from "./components/client-spotlight-carousel";

const performanceServices = [
  {
    title: "Google Ads Management",
    description:
      "Search, Performance Max, YouTube, Display and Demand Gen campaigns that capture high-intent demand, with conversion tracking and bid strategies aimed at CPA and ROAS goals.",
    image: "/services/google-ads.svg",
  },
  {
    title: "Meta Ads (Facebook & Instagram)",
    description:
      "Full-funnel social campaigns with audience strategy, creative testing, lead-gen forms and Conversions API setup to grow reach and lower cost per lead.",
    image: "/services/meta-ads.svg",
  },
  {
    title: "SEO & Organic Growth",
    description:
      "Technical SEO, on-page optimisation, content strategy and local SEO that build lasting organic visibility and cut reliance on paid media.",
    image: "/services/seo-growth.svg",
  },
  {
    title: "Marketing Automation",
    description:
      "Automated lead nurturing over WhatsApp, email and SMS: drip journeys, lead scoring and re-engagement flows that turn leads into customers.",
    image: "/services/marketing-automation.svg",
  },
  {
    title: "All-in-One CRM Solutions",
    description:
      "CRM setup, pipeline design, integrations and sales-team enablement, so marketing and sales work from one source of truth.",
    image: "/services/crm-solutions.svg",
  },
  {
    title: "eCommerce & Amazon Enablement",
    description:
      "End-to-end seller onboarding, listing optimisation, catalogue management and marketplace ads that get you selling faster.",
    image: "/services/ecommerce-amazon.svg",
  },
  {
    title: "Startup & Growth Consulting",
    description:
      "Go-to-market strategy, funnel architecture and unit-economics-led acquisition plans for early-stage and scaling businesses.",
    image: "/services/startup-consulting.svg",
  },
];
const industriesWeServe = [
  {
    name: "FinTech",
    icon: "💳",
    tone: "industry-blue",
    description:
      "Compliant, high-intent lead generation for lending, insurance, payments and investment products.",
  },
  {
    name: "EdTech",
    icon: "🎓",
    tone: "industry-yellow",
    description:
      "Enrolment-driven campaigns, counsellor-ready lead pipelines and automated admission funnels.",
  },
  {
    name: "Healthcare",
    icon: "🏥",
    tone: "industry-green",
    description:
      "Patient acquisition for clinics, hospitals and diagnostics, with appointment-booking automation.",
  },
  {
    name: "Hospitality",
    icon: "🏨",
    tone: "industry-pink",
    description:
      "Direct-booking growth for hotels, resorts and restaurants that reduces OTA dependency.",
  },
  {
    name: "Beauty & Wellness",
    icon: "✨",
    tone: "industry-lavender",
    description:
      "Footfall and booking campaigns for salons, spas, clinics and D2C wellness brands.",
  },
  {
    name: "Real Estate",
    icon: "🏢",
    tone: "industry-lime",
    description:
      "Qualified buyer leads, site-visit scheduling and CRM-led follow-up for developers and channel partners.",
  },
];
const navLinks = [
  { label: "Home", href: "#top" },
  { label: "CEO", href: "#ceo" },
  { label: "Services", href: "#courses" },
  { label: "Industries", href: "#industries" },
  { label: "Framework", href: "#framework" },
  { label: "Contact", href: "#contact" },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="PANDAeCE home">
            <Image
              className="brand-symbol"
              src="/pandaece-logo-whatsapp.jpeg"
              alt="PANDAeCE logo"
              width={112}
              height={112}
              priority
              unoptimized
            />
            <span className="brand-wordmark"><span>PANDA</span><span>eCe</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a href={link.href} key={link.label}>{link.label}</a>
            ))}
          </nav>
          <a
            className="button button-dark header-cta"
            href="https://crm.pandaece.com/widget/booking/iqNFYS5xEbr5KKALdpDJ"
            target="_blank"
            rel="noreferrer"
          >
            Book a Strategy Call
          </a>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a href={link.href} key={link.label}>{link.label}</a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid page-wrap">
            <div className="hero-copy">
              <Eyebrow>
                PERFORMANCE MARKETING · CRM ·{" "}
                <span style={{ whiteSpace: "nowrap" }}>MARKETING AUTOMATION</span>
              </Eyebrow>
              <h1>
                Turn Ad Spend into <span>Predictable Revenue.</span>
              </h1>
              <p className="hero-intro">
                PANDAeCe helps FinTech, EdTech, Healthcare, Hospitality, Beauty &amp; Wellness and Real Estate brands grow through data-driven Google Ads, Meta Ads, SEO, CRM and Marketing Automation. One accountable partner, from first click to closed deal.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-lime"
                  href="https://crm.pandaece.com/widget/booking/iqNFYS5xEbr5KKALdpDJ"
                  target="_blank"
                  rel="noreferrer"
                >
                  Book a Free Strategy Call
                </a>
                <a
                  className="button button-outline"
                  href="https://wa.me/918217794751?text=Hi%20Murali%2C%20we%20met%20recently.%20I'd%20like%20to%20discuss%20growth%20for%20my%20business."
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp Me
                </a>
              </div>
              <p style={{ marginTop: "12px" }}>
                <SaveContactButton
                  className="text-link"
                  label="⤓ Save My Contact"
                />
              </p>
              <p className="hero-trust-line">
                <strong>22+ Years in Digital Marketing</strong> ·{" "}
                <strong>Google Ads &amp; Meta Ads Specialists</strong> ·{" "}
                <strong>Full-Funnel CRM &amp; Automation</strong>
              </p>
            </div>

            <div className="hero-art" aria-label="An illustration of performance-driven digital marketing">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <span className="spark spark-one">✦</span>
              <span className="spark spark-two">✳</span>
              <span className="skill-chip chip-meta">🔍 Google Ads</span>
              <span className="skill-chip chip-ai">⚙️ Automation</span>
              <span className="skill-chip chip-shop">📈 SEO &amp; Growth</span>
              <span className="skill-chip chip-whatsapp">🔗 CRM Solutions</span>
              <span className="skill-chip chip-google">📣 Meta Ads</span>
              <div className="rocket-card">
                <span className="rocket-glow" />
                <span className="rocket-emoji" aria-hidden="true">
                  🚀
                </span>
                <svg className="rocket-artwork" viewBox="0 0 400 400" role="img" aria-label="Colorful rocket launching with a bright flame">
                  <circle cx="72" cy="115" r="10" fill="#39a9a4" />
                  <circle cx="321" cy="96" r="8" fill="#ffd43b" />
                  <circle cx="326" cy="294" r="12" fill="#42aaa7" />
                  <circle cx="110" cy="70" r="17" fill="#ffd43b" />
                  <path d="m112 106 7 15 16 6-16 7-7 16-7-16-16-7 16-6zM318 202l8 17 18 7-18 8-8 18-8-18-18-8 18-7zM88 283l6 12 13 5-13 6-6 13-6-13-13-6 13-5z" fill="#ffad18" />
                  <g transform="rotate(42 200 200)">
                    <path d="M200 286c-13 25-22 46-20 76 7-14 13-20 20-24 7 4 13 10 20 24 2-30-7-51-20-76z" fill="#ffd43b" />
                    <path d="M200 290c-10 19-15 34-14 54 5-9 9-13 14-16 5 3 9 7 14 16 1-20-4-35-14-54z" fill="#ff8a16" />
                    <path d="M143 127c4-57 30-94 57-117 27 23 53 60 57 117v147H143z" fill="#ead1ad" stroke="#122b50" strokeWidth="7" strokeLinejoin="round" />
                    <path d="M200 10c22 20 42 50 52 91h-52z" fill="#f43f48" />
                    <path d="M200 101h52v173h-52z" fill="#3ca9a8" />
                    <path d="M143 220c-33 13-49 35-55 67 24-7 43-6 61 2z" fill="#f43f48" stroke="#122b50" strokeWidth="6" strokeLinejoin="round" />
                    <path d="M257 220c33 13 49 35 55 67-24-7-43-6-61 2z" fill="#f43f48" stroke="#122b50" strokeWidth="6" strokeLinejoin="round" />
                    <path d="M143 267h114v22H143z" fill="#244c7b" />
                    <circle cx="200" cy="160" r="38" fill="#244c7b" />
                    <circle cx="200" cy="160" r="27" fill="#20c8d0" stroke="#ffad18" strokeWidth="5" />
                    <circle cx="190" cy="150" r="8" fill="#a7f4ee" />
                    <path d="M176 67c5-14 12-26 20-36" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
                  </g>
                </svg>
                <div className="rocket-label">
                  <b>Marketing &amp; Technology</b>
                  <div className="fuel-track">
                    <span />
                  </div>
                  <small>GROWTH FOCUS <strong className="growth-percent">0%</strong></small>
                </div>
              </div>
              <div className="sticky-note">
                Google Ads, Meta Ads<br />&amp; CRM Growth <span>↗</span>
              </div>
            </div>
          </div>
        </section>

        <div className="skills-ribbons" role="region" aria-label="PANDAeCE marketing services">
          {[
            {
              className: "skills-ribbon-dark",
              skills: ["22+ Years in Digital Marketing", "Google Ads & Meta Ads Specialists", "Full-Funnel CRM & Automation", "Performance Marketing", "SEO & Digital Marketing", "Website Development", "CRM Solutions", "Marketing Automation", "Creative & Branding"],
            },
            {
              className: "skills-ribbon-lime",
              skills: ["Strategic Marketing", "Creative Solutions", "Data-Driven Approach", "Modern Technology", "Finance & eCommerce", "Healthcare & Real Estate", "Startups & Enterprises"],
            },
          ].map(({ className, skills }) => (
            <div className={`skills-ribbon ${className}`} key={className}>
              <div className="skills-ribbon-track" aria-hidden="true">
                {[0, 1].map((copy) => (
                  <div className="skills-ribbon-group" key={copy}>
                    {skills.map((skill) => (
                      <span key={skill}>{skill}<i>✦</i></span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <section className="ceo-section" id="ceo" aria-labelledby="ceo-heading">
          <div className="page-wrap ceo-showcase">
            <div className="ceo-card-slot">
              <CeoCard />
            </div>

            <div className="ceo-leadership">
              <Eyebrow>Meet the Founder</Eyebrow>
              <h2>
                Murali N <span className="highlight">Naidu</span>
              </h2>
              <p className="ceo-lead">
                <strong>Founder &amp; CEO, PANDAeCe Pvt Ltd</strong>
                <br />
                Performance Marketer | Growth &amp; Startup Consultant
              </p>

              <p className="about-description">
                With over <strong className="bio-highlight">22 years</strong> in{" "}
                <strong className="bio-highlight">digital marketing and eCommerce enablement</strong>, I help businesses turn marketing into a{" "}
                <strong className="bio-highlight">measurable growth engine</strong>. My experience covers performance advertising on{" "}
                <strong className="bio-highlight">Google and Meta</strong>,{" "}
                <strong className="bio-highlight">SEO</strong>, onboarding sellers onto{" "}
                <strong className="bio-highlight">Amazon and other marketplaces</strong>,{" "}
                <strong className="bio-highlight">marketing automation</strong>, and{" "}
                <strong className="bio-highlight">all-in-one CRM rollouts</strong>. I also advise startups on{" "}
                <strong className="bio-highlight">go-to-market strategy</strong> and{" "}
                <strong className="bio-highlight">scalable customer acquisition</strong>.
              </p>
              <p className="ceo-lead" style={{ marginTop: "16px", fontWeight: 700 }}>
                At PANDAeCe, we don&apos;t sell clicks. We build revenue systems.
              </p>

              <div className="ceo-actions">
                <a
                  className="button button-dark"
                  href="https://www.linkedin.com/in/muralinnaidu/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="button button-outline"
                  href="mailto:[email]"
                >
                  Email Me
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="courses-section solutions-section performance-section" id="courses">
          <div className="page-wrap">
            <div className="performance-heading">
              <div className="business-needs-intro">
                <Eyebrow>Our Services</Eyebrow>
                <h2>Growth Solutions, <span className="highlight">Under One Roof</span></h2>
                <p>
                  Strategy, media, technology and automation that work together, so every rupee you spend is tracked, optimised and accountable.
                </p>
              </div>
              <a className="performance-explore" href="#performance-service-cards">Explore Our Services <span aria-hidden="true">→</span></a>
            </div>
            <ServiceCarousel>
              {performanceServices.map((service, index) => (
                <article className="performance-card" key={service.title}>
                  <div className="performance-card-art has-image">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 760px) 84vw, 460px"
                      loading="lazy"
                    />
                    <div className="performance-card-shade" aria-hidden="true" />
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <i aria-hidden="true">↗</i>
                  </div>
                  <div className="performance-card-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a className="performance-service-link" href="#contact">Explore Service <span aria-hidden="true">→</span></a>
                  </div>
                </article>
              ))}
            </ServiceCarousel>
          </div>
        </section>

        <section className="lusion-industries-section" id="industries" aria-labelledby="industries-heading">
          <div className="page-wrap">
            <div className="section-heading centered">
              <Eyebrow>Industries We Serve</Eyebrow>
              <h2 id="industries-heading" style={{ color: "#FFFFFF" }}>
                Industry Expertise That <span style={{ color: "#BFD4FF" }}>Speeds Up Results</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.88)" }}>
                Every industry has its own buyer journey, compliance rules and conversion triggers. We bring playbooks built for yours.
              </p>
            </div>
            <IndustriesDeck items={industriesWeServe} />
          </div>
        </section>

        <section className="steps-section" id="framework" aria-labelledby="framework-heading">
          <FrameworkScroll
            steps={[
              {
                number: "01",
                title: "Audit & Discover",
                description:
                  "We review your funnel, tracking, ad accounts and CRM to find where revenue is leaking.",
              },
              {
                number: "02",
                title: "Strategise & Build",
                description:
                  "We design channel mix, audiences, creatives, landing pages and automation flows around your KPIs.",
              },
              {
                number: "03",
                title: "Launch & Optimise",
                description:
                  "We run campaigns with continuous A/B testing, bid optimisation and budget reallocation.",
              },
              {
                number: "04",
                title: "Measure & Scale",
                description:
                  "Transparent dashboards track CPL, CAC, ROAS and pipeline value. We scale what works.",
              },
            ]}
          />
        </section>

        <MarketingComparison />

        <section className="proof-section" id="results" aria-labelledby="results-heading">
          <div className="page-wrap">
            <div className="section-heading centered">
              <Eyebrow>Results That Speak</Eyebrow>
              <h2 id="results-heading">
                Results That <span className="highlight">Speak</span>
              </h2>
            </div>

            <div className="proof-stats-grid">
              <article className="proof-stat-card">
                <strong>50+</strong>
                <span>Brands Served</span>
              </article>
              <article className="proof-stat-card">
                <strong>₹5 Cr+</strong>
                <span>Ad Spend Managed</span>
              </article>
              <article className="proof-stat-card">
                <strong>35%</strong>
                <span>Avg. Reduction in CPL</span>
              </article>
            </div>

            <ClientSpotlightCarousel
              items={[
                {
                  src: "/clients/tl-academy.jpg",
                  alt: "TL Academy",
                  tag: "EdTech",
                  note: "Enrolment-focused performance campaigns and lead-generation funnels built for consistent student inquiries.",
                },
                {
                  src: "/clients/zoomb-education.png",
                  alt: "Zoomb Education",
                  tag: "EdTech",
                  note: "Targeted Google and Meta acquisition paired with counsellor-ready CRM pipelines and follow-up automation.",
                },
                {
                  src: "/clients/cowrin.png",
                  alt: "COWRIN",
                  tag: "Content & Growth",
                  note: "Intent-led digital strategy combining organic SEO visibility, paid media, and conversion tracking.",
                },
                {
                  src: "/clients/safetrader.webp",
                  alt: "The SafeTrader",
                  tag: "FinTech",
                  note: "Compliant high-intent lead generation with structured audience targeting and measurable acquisition costs.",
                },
                {
                  src: "/clients/trading-minds.png",
                  alt: "The Trading Minds",
                  tag: "FinTech",
                  note: "Full-funnel social and search advertising connected to automated WhatsApp and email nurturing.",
                },
                {
                  src: "/clients/shukfinch.png",
                  alt: "ShukFinch",
                  tag: "FinTech",
                  note: "Data-driven performance marketing focused on qualified leads, transparent reporting, and steady pipeline growth.",
                },
                {
                  src: "/clients/quants-grow.webp",
                  alt: "Quants Grow",
                  tag: "FinTech",
                  note: "Scalable customer acquisition frameworks engineered around tracking, optimization, and clear ROI goals.",
                },
                {
                  src: "/clients/royale-concorde.png",
                  alt: "Royale Concorde Aviation Academy",
                  tag: "EdTech",
                  note: "Admission-driven performance campaigns and automated student enquiry nurturing built for consistent enrolment growth.",
                },
                {
                  src: "/clients/trading-learner.png",
                  alt: "Trading Learner",
                  tag: "FinTech · EdTech",
                  note: "High-intent lead generation and structured nurturing funnels connecting aspiring traders to learning programs.",
                },
                {
                  src: "/clients/mehta-insights.png",
                  alt: "Mehta Insights",
                  tag: "FinTech",
                  note: "Compliant performance marketing and trust-focused lead pipelines designed for research and advisory audiences.",
                },
                {
                  src: "/clients/call-fx.png",
                  alt: "Call Fx",
                  tag: "FinTech",
                  note: "Targeted international performance campaigns and CRM-driven lead nurturing built for trading audiences.",
                },
                {
                  src: "/clients/hub-of-mentors.jpg",
                  alt: "Hub of Mentors",
                  tag: "EdTech",
                  note: "Enrolment-driven digital campaigns and automated student follow-up funnels connecting learners with mentors.",
                },
                {
                  src: "/clients/elevate-training.jpg",
                  alt: "Elevate Training & Consulting Services",
                  tag: "EdTech · Consulting",
                  note: "Performance-driven lead generation and structured CRM pipelines designed for training and consulting growth.",
                },
                {
                  src: "/clients/aasd.png",
                  alt: "AASD",
                  tag: "Digital Outreach",
                  note: "Strategic digital communication, audience reach campaigns, and structured engagement workflows.",
                },
                {
                  src: "/clients/divine-overseas.png",
                  alt: "Divine Overseas Education & Immigration",
                  tag: "EdTech · Overseas",
                  note: "Targeted student acquisition campaigns and counsellor-ready CRM pipelines for study-abroad enquiries.",
                },
                {
                  src: "/clients/little-millennium.jpg",
                  alt: "Little Millennium",
                  tag: "EdTech · Preschool",
                  note: "Local admission campaigns and automated parent enquiry follow-ups designed to drive consistent preschool enrolments.",
                },
                {
                  src: "/clients/bachpan.jpg",
                  alt: "Bachpan",
                  tag: "EdTech · Preschool",
                  note: "Targeted local lead generation and admission-focused nurturing flows built for preschool growth.",
                },
              ]}
            />
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="page-wrap">
            <CursorGlowWord word="PANDAeCe" caption="" />
          </div>
          <div className="page-wrap contact-layout">
            <div className="contact-intro">
              <Eyebrow>Contact Us</Eyebrow>
              <h2 id="contact-heading">
                Ready to Make Your Marketing <span className="highlight-lime">Measurable?</span>
              </h2>
              <p>
                Book a free 30-minute strategy call. We&apos;ll review your current funnel and share practical growth opportunities, with no obligation.
              </p>
              <div className="contact-quick-links">
                <a
                  className="button button-lime"
                  href="https://crm.pandaece.com/widget/booking/iqNFYS5xEbr5KKALdpDJ"
                  target="_blank"
                  rel="noreferrer"
                  data-cta="book-final"
                >
                  📅 Book a Free Strategy Call
                </a>
                <a
                  className="button button-whatsapp"
                  href="https://wa.me/918217794751?text=Hi%20Murali%2C%20we%20met%20recently.%20I'd%20like%20to%20discuss%20growth%20for%20my%20business."
                  target="_blank"
                  rel="noreferrer"
                  data-cta="whatsapp-final"
                >
                  💬 WhatsApp Me
                </a>
                <a
                  className="button button-outline contact-book-btn"
                  href="tel:+918217794751"
                  data-cta="call-final"
                >
                  📞 Call: +91 82177 94751
                </a>
                <a
                  className="button button-outline contact-book-btn"
                  href="mailto:info@pandaece.com"
                  data-cta="email-final"
                >
                  ✉️ Email: info@pandaece.com
                </a>
                <SaveContactButton
                  className="button button-outline contact-book-btn"
                  label="⤓ Save Contact (.vcf)"
                />
              </div>
            </div>

            <div className="contact-form-card contact-details-card">
              <h3>PandaeCe Private Limited</h3>
              <ul className="contact-details-list">
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">📍</span>
                  <div>
                    <small>Address</small>
                    <p>#292, 4th Floor, 7th Main Road, Vyalikaval HBCS Layout, Nagavara, Bengaluru, Karnataka 560045, India</p>
                  </div>
                </li>
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">📞</span>
                  <div>
                    <small>Phone</small>
                    <a href="tel:+918217794751">+91 82177 94751</a>
                  </div>
                </li>
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">✉️</span>
                  <div>
                    <small>Email</small>
                    <a href="mailto:info@pandaece.com">info@pandaece.com</a>
                  </div>
                </li>
                <li>
                  <span className="contact-detail-icon" aria-hidden="true">🌐</span>
                  <div>
                    <small>Website</small>
                    <a href="https://pandaece.com/" target="_blank" rel="noreferrer">pandaece.com</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <section className="simple-confetti-section" aria-label="Let's work together">
        <ConfettiCanvas />
        <div className="simple-confetti-content">
          <p className="simple-confetti-eyebrow">READY TO GROW WITH PANDAeCe?</p>
          <AnimatedCtaText />
          <a
            href="https://crm.pandaece.com/widget/booking/iqNFYS5xEbr5KKALdpDJ"
            target="_blank"
            rel="noreferrer"
            className="book-now-badge"
            data-cta="book-confetti"
          >
            <span className="book-now-top">BOOK</span>
            <span className="book-now-bottom">NOW</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-wrap footer-inner">
          <a className="brand" href="#top" aria-label="PANDAeCE home">
            <Image
              className="brand-symbol"
              src="/pandaece-logo-whatsapp.jpeg"
              alt="PANDAeCE logo"
              width={112}
              height={112}
              priority
              unoptimized
            />
            <span className="brand-wordmark"><span>PANDA</span><span>eCe</span></span>
          </a>
          <div className="footer-social-wrap">
            <p className="footer-city">PANDAeCe Pvt Ltd · Bengaluru, India</p>
            <div className="footer-social-links">
              <a
                href="https://pandaece.com/"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Website"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>Website</span>
              </a>
              <a
                href="https://www.linkedin.com/company/thepandaece"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href="https://www.instagram.com/thepandaece?hvrq=MTZkdXVlZmVwcXU0eg=="
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>
          <span>© 2026 PANDAeCe Pvt Ltd. All rights reserved.</span>
        </div>
      </footer>
      <a
        href="https://wa.me/918217794751?text=Hi%20Murali%2C%20we%20met%20recently.%20I'd%20like%20to%20discuss%20growth%20for%20my%20business."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        data-cta="whatsapp-floating"
        style={{
          position: "fixed",
          right: "20px",
          bottom: "20px",
          zIndex: 50,
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "#25D366",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(37, 211, 102, 0.4)",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 13.97c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
        </svg>
      </a>
      <ActivityToast />
      <CursorTrail />
    </>
  );
}
