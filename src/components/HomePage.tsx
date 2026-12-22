import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  ClipboardCheck,
  Lightbulb,
  Users,
} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  LINKEDIN_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  type PageRoute,
} from './Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

const EXPERTISE_ITEMS = [
  {
    icon: BarChart3,
    title: 'Business Analysis & Discovery',
    description:
      'Understanding business models, identifying challenges, conducting discovery, gathering requirements and translating business needs into actionable outcomes.',
  },
  {
    icon: Lightbulb,
    title: 'Solution Consulting & Design',
    description:
      'Developing solution approaches, evaluating platform capabilities, creating proposals and pitch decks, contributing to estimates and aligning solutions with business objectives.',
  },
  {
    icon: ClipboardCheck,
    title: 'Product & Project Delivery',
    description:
      'Product requirement definition, workflow coordination, timelines, stakeholder management, QA coordination, dependency tracking and implementation support.',
  },
  {
    icon: Users,
    title: 'MarTech & Customer Engagement',
    description:
      'Customer engagement platforms, platform migrations, campaign strategy, journey management, event taxonomy, integrations and managed services.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Data-Driven Solutions',
    description:
      'AI-led product initiatives, campaign decisioning workflows, enterprise data discovery, Reinforcement Learning-related workstreams and API integration validation.',
  },
];

const ORG_LOGOS_ROW_1 = [
  { src: '/assets/portfolio/logo_bajaj.png', alt: 'Bajaj Markets', className: 'h-9' },
  { src: '/assets/portfolio/logo_unicef.png', alt: 'UNICEF', className: 'h-6' },
  { src: '/assets/portfolio/logo_americana.png', alt: 'Americana Restaurants', className: 'h-9' },
  { src: '/assets/portfolio/logo_apparel_group.png', alt: 'Apparel Group', className: 'h-8' },
  { src: '/assets/portfolio/logo_aldo.png', alt: 'ALDO', className: 'h-6' },
  { src: '/assets/portfolio/logo_victorias_secret.png', alt: "Victoria's Secret", className: 'h-9' },
  { src: '/assets/portfolio/logo_crocs.png', alt: 'Crocs', className: 'h-5' },
  { src: '/assets/portfolio/logo_bath_body_works.png', alt: 'Bath & Body Works', className: 'h-8' },
  { src: '/assets/portfolio/logo_rnb.png', alt: 'R&B', className: 'h-8' },
];

const ORG_LOGOS_ROW_2 = [
  { src: '/assets/portfolio/logo_jockey.png', alt: 'Jockey', className: 'h-7' },
  { src: '/assets/portfolio/logo_gynoveda.png', alt: 'Gynoveda', className: 'h-5' },
  { src: '/assets/portfolio/logo_giva.png', alt: 'GIVA', className: 'h-8' },
  { src: '/assets/portfolio/logo_akasa_air.png', alt: 'Akasa Air', className: 'h-8' },
  { src: '/assets/portfolio/logo_jetapult.png', alt: 'Jetapult', className: 'h-5' },
  { src: '/assets/portfolio/logo_hdfc_mf.png', alt: 'HDFC Mutual Fund', className: 'h-7' },
  { src: '/assets/portfolio/logo_club_mahindra.png', alt: 'Club Mahindra', className: 'h-9' },
  { src: '/assets/portfolio/logo_govardhan.png', alt: 'Govardhan Ecovillage', className: 'h-10' },
  { src: '/assets/portfolio/logo_truva.png', alt: 'Truva', className: 'h-7' },
  { src: '/assets/portfolio/logo_casetify.png', alt: 'CASETiFY', className: 'h-6' },
];

interface CaseStudyCard {
  id: Exclude<PageRoute, 'home'>;
  logos: { src: string; alt: string; className: string }[];
  title: string;
  description: string;
  tags: string[];
}

const CASE_STUDIES: CaseStudyCard[] = [
  {
    id: 'bajaj-markets',
    logos: [{ src: '/assets/portfolio/logo_bajaj.png', alt: 'Bajaj Markets', className: 'h-6 w-6 rounded-[2px]' }],
    title: 'Bajaj Markets - AI-Powered Marketing Decisioning Platform',
    description:
      'An AI-powered marketing decisioning platform designed to transform customer engagement through data-driven insights, predictive intelligence and personalised decision-making. I contributed across the product lifecycle, from business discovery and solutioning to product requirements, functional design, UI/UX, technical coordination and implementation validation, helping translate business objectives into an intelligent, outcome-driven solution.',
    tags: ['Product Strategy', 'Business Analysis', 'AI/ML Solutioning', 'Product Design'],
  },
  {
    id: 'americana',
    logos: [{ src: '/assets/portfolio/logo_americana.png', alt: 'Americana Restaurants', className: 'h-6' }],
    title: 'Americana Restaurants - QSR Data Model & Actionable Customer 360',
    description:
      'Building a unified Customer 360 foundation across 11 markets by bringing together transactional and behavioural data to enable advanced analytics, predictive decisioning and smarter marketing activation. I contributed across project management, business analysis, data validation and dashboard design. Worked closely with cross-functional teams to ensure data accuracy, reporting consistency and alignment between business requirements and delivered dashboards.',
    tags: ['Project Management', 'Business Analysis', 'Data Validation', 'Dashboard Design'],
  },
  {
    id: 'unicef',
    logos: [{ src: '/assets/portfolio/logo_unicef.png', alt: 'UNICEF', className: 'h-4' }],
    title: 'UNICEF - Donor Engagement & Retention Automation',
    description:
      'Supporting donor engagement across 7–8 countries through Salesforce Marketing Cloud, with personalised email campaigns and approximately 50 automated customer journeys. My contribution covered email development, AMPscript personalisation, journey building, campaign optimisation and performance reporting. The work focused on strengthening donor retention, improving engagement throughout the donor lifecycle and encouraging continued contributions through relevant, timely communication.',
    tags: ['Salesforce Marketing Cloud', 'Email Marketing', 'Journey Builder', 'AMPscript'],
  },
  {
    id: 'truva-casetify',
    logos: [
      { src: '/assets/portfolio/logo_truva.png', alt: 'Truva', className: 'h-5' },
      { src: '/assets/portfolio/logo_casetify.png', alt: 'CASETiFY', className: 'h-4' },
    ],
    title: 'CRM & Marketing Automation Integrations',
    description:
      'Connecting CRM and marketing automation platforms through seamless integrations, customer data synchronisation, compliance workflows and campaign enablement. Contributed to two successfully delivered projects: Casetify (FTC DNC Compliance Automation with Braze) and Truva (Zoho CRM–Netcore Integration). Managed business analysis, technical coordination, stakeholder communication, business testing and end-to-end delivery.',
    tags: ['Technical Project Management', 'CRM Integration', 'Marketing Automation', 'Stakeholder Management'],
  },
  {
    id: 'migration-automation',
    logos: [
      { src: '/assets/portfolio/logo_gynoveda.png', alt: 'Gynoveda', className: 'h-4' },
      { src: '/assets/portfolio/logo_giva.png', alt: 'GIVA', className: 'h-5' },
      { src: '/assets/portfolio/logo_akasa_air.png', alt: 'Akasa Air', className: 'h-4' },
      { src: '/assets/portfolio/logo_club_mahindra.png', alt: 'Club Mahindra', className: 'h-5' },
    ],
    title: 'Customer Journey Migration & Marketing Automation Transformation',
    description:
      'A multi-client portfolio of marketing automation migrations focused on transitioning customer journeys, preserving existing business workflows and building scalable omnichannel engagement experiences. Worked across four client engagements – Giva, Gynoveda, Club Mahindra and Akasa, migrating journeys across multiple platforms while ensuring continuity of customer lifecycle communication. Contributed to journey discovery, migration planning, workflow documentation, platform coordination and validation across diverse customer engagement use cases.',
    tags: ['Martech Migration', 'Customer Lifecycle Automation', 'Journey Orchestration', 'Omnichannel Engagement'],
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div id="top" className="min-h-screen bg-[#f6f4f0] text-[#191100]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-black/5">
        <img
          src="/assets/portfolio/hero_home_bajaj.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.22] pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f6f4f0]/88 via-[#f6f4f0]/75 to-[#f6f4f0]/55 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-[1200px] flex-col md:flex-row md:items-end justify-between gap-6 px-5 sm:px-8 pt-10 sm:pt-14 pb-0">
          <div className="flex-1 pb-10 sm:pb-14 max-w-[780px]">
            <h1 className="text-[1.65rem] sm:text-[2.1rem] lg:text-[2.35rem] font-extrabold tracking-tight text-black leading-[1.15]">
              BUSINESS &amp; PRODUCT SOLUTIONS PROFESSIONAL
            </h1>
            <p className="mt-3.5 text-[1rem] sm:text-[1.22rem] font-medium text-[#191100] leading-snug">
              Business Analysis <span className="text-[#191100]/45 mx-1">|</span> Solution Consulting{' '}
              <span className="text-[#191100]/45 mx-1">|</span> Product Delivery{' '}
              <span className="text-[#191100]/45 mx-1">|</span> MarTech
            </p>
            <p className="mt-5 max-w-[620px] text-[0.95rem] sm:text-[1.02rem] leading-[1.6] text-[#191100]/90">
              Someone who understands business requirements, shapes practical solutions and
              coordinates their journey towards implementation.
            </p>
          </div>

          <div className="flex justify-center md:justify-end shrink-0 md:w-[270px] lg:w-[310px]">
            <img
              src="/assets/portfolio/madhuri_headshot.png"
              alt="Madhuri Kurhade"
              className="block w-[220px] sm:w-[250px] lg:w-[285px] h-auto object-contain object-bottom drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Expertise */}
        <section id="expertise" className="pt-12 pb-10 scroll-mt-16">
          <h2 className="section-heading">Expertise</h2>
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-7">
            {EXPERTISE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#ffecdd] text-[#e87d2a] shrink-0">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <h3 className="text-[1rem] font-bold text-[#191100] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[0.83rem] leading-[1.6] text-[#191100]/85">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Organizations I've worked with */}
        <section className="py-6">
          <h2 className="section-heading">Organizations I’ve worked with</h2>
          <div className="mt-6 bg-[#ffecdd] px-4 sm:px-6 py-6 space-y-6">
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 items-center gap-x-4 gap-y-5">
              {ORG_LOGOS_ROW_1.map((logo) => (
                <div
                  key={logo.alt}
                  className="flex h-11 w-full items-center justify-center px-1"
                  title={logo.alt}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={`${logo.className} w-auto max-w-full object-contain`}
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 items-center gap-x-3 gap-y-5">
              {ORG_LOGOS_ROW_2.map((logo) => (
                <div
                  key={logo.alt}
                  className="flex h-11 w-full items-center justify-center px-1"
                  title={logo.alt}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={`${logo.className} w-auto max-w-full object-contain`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Work & Case Studies */}
        <section id="portfolio" className="pt-12 pb-8 scroll-mt-16">
          <h2 className="section-heading">Selected Work &amp; Case Studies</h2>
          <div className="mt-7 space-y-9">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="group border-b border-[#191100]/10 pb-8 last:border-b-0"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-2 shrink-0">
                    {cs.logos.map((lg) => (
                      <img
                        key={lg.alt}
                        src={lg.src}
                        alt={lg.alt}
                        className={`${lg.className} w-auto object-contain`}
                      />
                    ))}
                  </div>
                  <h3 className="text-[1.12rem] sm:text-[1.22rem] font-bold text-[#191100] leading-snug">
                    <button
                      type="button"
                      onClick={() => onNavigate(cs.id)}
                      className="text-left hover:text-[#27326d] transition-colors cursor-pointer"
                    >
                      {cs.title}
                    </button>
                  </h3>
                </div>

                <p className="mt-2.5 text-[0.86rem] leading-[1.65] text-[#191100]/85 max-w-[1060px]">
                  {cs.description}
                </p>

                <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {cs.tags.map((tag) => (
                    <div key={tag} className="tag-box">
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate(cs.id)}
                    className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-[#191100] hover:text-[#e87d2a] transition-colors cursor-pointer"
                  >
                    <span className="border-b border-transparent group-hover:border-[#e87d2a]">
                      Explore Case Study
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Domains & Technology Ecosystem */}
        <section className="py-10">
          <h2 className="section-heading">Domains &amp; Technology Ecosystem</h2>
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="text-[1rem] font-bold text-[#191100]">Domains</h3>
              <ul className="mt-2.5 space-y-1.5 text-[0.88rem] font-semibold text-[#e87d2a]">
                <li className="flex items-center gap-2">
                  <span>•</span>
                  <span>MarTech &amp; Marketing Automation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>•</span>
                  <span>Customer Engagement</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>•</span>
                  <span>AI &amp; Decisioning Initiatives</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1rem] font-bold text-[#191100]">Platform &amp; Tools</h3>
              <ul className="mt-2.5 space-y-2 text-[0.88rem] leading-[1.6]">
                <li className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="text-[#e87d2a] font-bold">•</span>
                  <span className="font-semibold text-[#e87d2a]">Customer Engagement</span>
                  <span className="text-[#191100] font-semibold">
                    – MoEngage, CleverTap, SFMC, Braze, Netcore, Contlo, WebEngage
                  </span>
                </li>
                <li className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="text-[#e87d2a] font-bold">•</span>
                  <span className="font-semibold text-[#e87d2a]">Messaging &amp; CPaaS</span>
                  <span className="text-[#191100] font-semibold">
                    – Karix, Infobip, Gupshup, ValueFirst
                  </span>
                </li>
                <li className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="text-[#e87d2a] font-bold">•</span>
                  <span className="font-semibold text-[#e87d2a]">Analytics &amp; Data Exposure</span>
                  <span className="text-[#191100] font-semibold">
                    – SQL, Power BI, Databricks, Redshift
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Professional Experience */}
        <section id="about" className="py-10 scroll-mt-16">
          <h2 className="section-heading">Professional Experience</h2>
          <div className="mt-6">
            <h3 className="text-[1.45rem] font-bold text-[#e87d2a] leading-tight">
              Attributes
            </h3>
            <p className="mt-1 text-[0.85rem] font-semibold text-[#191100]">
              May 2024 – Present | Pune, India
            </p>

            <div className="mt-5 space-y-6">
              <div>
                <h4 className="text-[1.08rem] font-bold text-[#191100]">
                  Senior Business Analyst (Level 3)
                </h4>
                <p className="text-[0.82rem] font-medium text-[#191100]/75">
                  April 2026 – Present
                </p>
                <p className="mt-1.5 text-[0.86rem] leading-[1.6] text-[#191100]/85">
                  Working across enterprise business discovery, solution consulting, product
                  initiatives and technology-enabled delivery. Connecting business requirements
                  with practical solutions and coordinating cross-functional execution.
                </p>
              </div>

              <div>
                <h4 className="text-[1.08rem] font-bold text-[#191100]">
                  Associate Business Analyst
                </h4>
                <p className="text-[0.82rem] font-medium text-[#191100]/75">
                  April 2025 – March 2026
                </p>
                <p className="mt-1.5 text-[0.86rem] leading-[1.6] text-[#191100]/85">
                  Expanded responsibilities across client discovery, solution development, MarTech
                  transformation, product coordination and implementation.
                </p>
              </div>

              <div>
                <h4 className="text-[1.08rem] font-bold text-[#191100]">
                  Business Analyst
                </h4>
                <p className="text-[0.82rem] font-medium text-[#191100]/75">
                  May 2024 – March 2025
                </p>
                <p className="mt-1.5 text-[0.86rem] leading-[1.6] text-[#191100]/85">
                  Built foundational experience in business analysis, customer engagement platforms,
                  campaign operations, migration projects and client delivery.
                  <br />
                  Career progression: Two promotions within two years, progressing through three
                  professional designations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Beyond Corporate Work */}
        <section className="py-10">
          <h2 className="section-heading">Beyond Corporate Work</h2>
          <p className="mt-4 text-[0.86rem] text-[#191100]/85">
            Building, contributing and exploring ideas beyond my professional role.
          </p>

          <div className="mt-5 space-y-5">
            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Founder : <span className="text-[#e87d2a]">Samajbhan</span>
              </h3>
              <p className="mt-1 text-[0.85rem] text-[#191100]/85">
                Founded a social-impact initiative focused on community engagement and creating
                positive social change.
              </p>
            </div>

            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Leadership &amp; Social Impact :{' '}
                <span className="text-[#e87d2a]">
                  Yogi Foundation, Aapan Foundation &amp; Team Tarunaai Foundation
                </span>
              </h3>
              <p className="mt-1 text-[0.85rem] text-[#191100]/85">
                Core team member and director, contributing to organisational initiatives and
                community-oriented work.
              </p>
            </div>

            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Freelance &amp; Consulting : Digital Marketing &amp; Business Consulting
              </h3>
              <p className="mt-1 text-[0.85rem] leading-[1.6] text-[#191100]/85">
                Worked with businesses, organisations and consulting teams on digital marketing
                strategy, social media management, email marketing and performance marketing.
                <br />
                Selected engagements:{' '}
                <span className="text-[#e87d2a] font-medium">
                  Praneta Political Consultancy, Chedo Tech, Team Tarunaai, Aryan Eco Resort and
                  Vidyarthi Sahayyak Samiti.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-10">
          <h2 className="section-heading">Education</h2>
          <div className="mt-6 space-y-5 max-w-[680px]">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[1.02rem] font-bold text-[#191100]">
                  Bachelor’s in Technology – Computer Science
                </h3>
                <span className="text-[0.82rem] font-medium text-[#191100]/75 tabular-nums">
                  (2020–2024)
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-2 text-[0.84rem] text-[#191100]/85">
                <span>Vishwakarma Institute of Information Technology (VIIT), Pune</span>
                <span className="tabular-nums">
                  <strong className="font-bold text-[#191100]">8.97</strong>/10 cgpa
                </span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[1.02rem] font-bold text-[#191100]">
                  Higher Secondary Certificate (HSC)
                </h3>
                <span className="text-[0.82rem] font-medium text-[#191100]/75 tabular-nums">
                  (2019–2020)
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-2 text-[0.84rem] text-[#191100]/85">
                <span>Maharashtra State Board</span>
                <span className="font-bold text-[#191100] tabular-nums">76.92%</span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[1.02rem] font-bold text-[#191100]">
                  Secondary School Certificate (SSC)
                </h3>
                <span className="text-[0.82rem] font-medium text-[#191100]/75 tabular-nums">
                  (2017–2018)
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-2 text-[0.84rem] text-[#191100]/85">
                <span>Maharashtra State Board</span>
                <span className="font-bold text-[#191100] tabular-nums">91.00%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pt-10 pb-16 scroll-mt-16">
          <h2 className="section-heading">Contact</h2>
          <div className="mt-5 space-y-2 text-[0.9rem] text-[#191100]">
            <p>
              Mobile Number –{' '}
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="font-medium hover:text-[#e87d2a] underline decoration-[#e87d2a]/40 underline-offset-2 transition-colors"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
            <p>
              Email Id –{' '}
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="font-medium hover:text-[#e87d2a] underline decoration-[#e87d2a]/40 underline-offset-2 transition-colors"
              >
                {EMAIL_ADDRESS}
              </a>
            </p>
            <p>
              LinkedIn –{' '}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#191100] hover:text-[#e87d2a] underline decoration-[#e87d2a]/50 underline-offset-2 transition-colors break-all"
              >
                {LINKEDIN_URL}
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
