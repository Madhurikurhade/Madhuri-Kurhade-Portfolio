import {
  BarChart3,
  Lightbulb,
  Sparkles,
  Users,
  Workflow,
  ZoomIn,
} from 'lucide-react';
import { CaseStudyFooterNav } from './CaseStudyFooterNav';
import type { PageRoute } from './Navbar';

interface Props {
  onNavigate: (page: PageRoute) => void;
  onOpenLightbox: (src: string, alt: string) => void;
}

const ROLE_CARDS = [
  {
    title: 'Business Analysis & Documentation',
    bullets: [
      'Understood client requirements and translated them into structured business requirements.',
      'Created the Business Requirements Document (BRD).',
      'Broke down requirements into actionable tasks and expected deliverables.',
      'Explained client expectations and functional requirements to individual teams.',
    ],
  },
  {
    title: 'Project & Sprint Management',
    bullets: [
      'Coordinated data engineering, analytics and development teams.',
      'Conducted Scrum ceremonies and tracked sprint progress.',
      'Created and reviewed tasks, followed up on dependencies and monitored deliverables.',
      'Provided regular project updates and coordinated issue resolution.',
    ],
  },
  {
    title: 'Data Transformation Review',
    bullets: [
      'Reviewed data transformations and implemented business logic with the data engineering team.',
      'Validated transformation outputs against business requirements.',
      'Identified data discrepancies and coordinated corrective actions.',
    ],
  },
  {
    title: 'CleverTap Analytics & Data Validation',
    bullets: [
      'Explored different combinations of CleverTap Analytics sections to derive required business metrics.',
      'Investigated and manually verified analytical findings rather than relying only on pre-built reports.',
      'Reconciled CleverTap data against Databricks outputs.',
      'Performed cross-platform validation to ensure data accuracy and consistency.',
    ],
  },
  {
    title: 'Dashboard Design & Testing',
    bullets: [
      'Personally created the final dashboard wireframes.',
      'Defined KPI presentation, chart selection, dashboard layouts and visual representation.',
      'Translated business reporting requirements into intuitive dashboard designs.',
      'Tested Power BI dashboards, validating KPI calculations, filters and reported metrics against CleverTap and Databricks data.',
    ],
  },
];

const EXPERTISE_GRID = [
  {
    icon: Users,
    title: 'Unified Customer 360',
    desc: 'Consolidated customer information across brands and markets.',
  },
  {
    icon: Lightbulb,
    title: 'Advanced QSR Analytics',
    desc: 'Centralised data to support business reporting and customer insights.',
  },
  {
    icon: Sparkles,
    title: 'Next Best Offer (NBO)',
    desc: 'A foundation for more relevant, customer-oriented offer recommendations.',
  },
  {
    icon: BarChart3,
    title: 'Predictive Intelligence',
    desc: 'Supporting advanced analytical and predictive use cases.',
  },
  {
    icon: Workflow,
    title: 'Campaign Automation',
    desc: 'Enabling data-driven audience activation and marketing workflows.',
  },
];

const SKILLS = [
  'Business Analysis',
  'Project Management',
  'Scrum',
  'Requirements Engineering',
  'Databricks',
  'CleverTap Analytics',
  'Data Validation',
  'Power BI',
  'Dashboard Design',
  'KPI Visualisation',
  'Stakeholder Management',
  'Cross-functional Coordination',
  'Martech Strategy',
];

export function AmericanaCaseStudy({ onNavigate, onOpenLightbox }: Props) {
  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#191100]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/10">
        <img
          src="/assets/portfolio/hero_americana.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.30]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f6f4f0]/86 via-[#f6f4f0]/74 to-[#e9eef2]/68"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
          <h1 className="text-[1.65rem] sm:text-[2.2rem] font-extrabold tracking-tight text-black leading-[1.15]">
            AMERICANA RESTAURANTS - QSR DATA MODEL &amp; ACTIONABLE C-360
          </h1>
          <p className="mt-3 text-[1rem] sm:text-[1.22rem] font-medium text-[#191100]">
            Business Analysis <span className="text-[#191100]/45 mx-1">|</span> Project Management{' '}
            <span className="text-[#191100]/45 mx-1">|</span> Data Validation{' '}
            <span className="text-[#191100]/45 mx-1">|</span> Dashboard Design
          </p>
          <p className="mt-5 max-w-[980px] text-[0.9rem] sm:text-[0.98rem] leading-[1.65] text-[#191100]/90">
            Building a unified Customer 360 foundation across 3 brands and 11 markets by bringing
            together transactional and behavioural data to enable advanced analytics, predictive
            decisioning and smarter marketing activation. My contribution spanned project
            management, business analysis, data validation and dashboard design.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 space-y-10">
        {/* The Business Context */}
        <section>
          <h2 className="section-heading">The Business Context</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88 max-w-[1000px]">
            Americana operates across multiple brands and markets, creating a need for a unified
            approach to customer data, analytics and marketing intelligence.
            <br />
            The project focused on consolidating customer information across 3 brands and 11 markets
            to establish a centralised Customer 360 foundation.
            <br />
            The objective was to make customer data more accessible, consistent and actionable,
            supporting better business insights and data-driven marketing decisions.
          </p>
        </section>

        {/* Business Objective */}
        <section>
          <h2 className="section-heading">Business Objective</h2>
          <p className="mt-3 text-[0.86rem] text-[#191100]/88">The initiative aimed to:</p>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
            <li>Consolidate customer data across multiple brands and markets.</li>
            <li>Establish a centralised QSR data foundation on Databricks.</li>
            <li>Enable advanced customer analytics and unified reporting.</li>
            <li>Build a foundation for Next Best Offer (NBO) and predictive use cases.</li>
            <li>Support campaign automation and audience activation.</li>
            <li>Improve data accessibility and business decision-making.</li>
          </ul>
        </section>

        {/* My Role & Contributions */}
        <section>
          <h2 className="section-heading">My Role &amp; Contributions</h2>
          <p className="mt-3 text-[0.86rem] text-[#191100]/88">
            I worked as the Project Manager / Business Analyst, bridging client requirements,
            technical implementation and business-facing analytics.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {ROLE_CARDS.map((card) => (
              <div key={card.title} className="bg-[#ffecdd] p-5 space-y-2.5">
                <h3 className="text-[1.02rem] font-bold text-[#e87d2a] leading-snug">
                  {card.title}
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-[0.82rem] leading-[1.58] text-[#191100]/90">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Power BI Dashboard preview card matching PDF Page 3 */}
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  '/assets/portfolio/americana_dashboard.jpg',
                  'Americana Restaurants — Power BI Installs & Segmentation Dashboard'
                )
              }
              className="group relative flex items-center justify-center bg-white border border-black/10 p-2 overflow-hidden cursor-zoom-in"
            >
              <img
                src="/assets/portfolio/americana_dashboard.jpg"
                alt="Americana Restaurants Power BI Dashboard"
                className="w-full h-full object-contain"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 bg-black/75 px-2.5 py-1 text-[0.72rem] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-3.5 w-3.5" /> View full dashboard
              </span>
            </button>
          </div>
        </section>

        {/* Expertise / Project Foundation */}
        <section>
          <h2 className="section-heading">Expertise</h2>
          <p className="mt-3 text-[0.86rem] text-[#191100]/88">
            The project established a foundation for:
          </p>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {EXPERTISE_GRID.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#ffecdd] text-[#e87d2a] shrink-0">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <h3 className="text-[1.02rem] font-bold text-[#191100]">{item.title}</h3>
                  </div>
                  <p className="text-[0.83rem] leading-[1.6] text-[#191100]/85">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Project Deliverables */}
        <section>
          <h2 className="section-heading">Project Deliverables</h2>
          <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
            <li>Business Requirements Document (BRD).</li>
            <li>Requirement breakdown and sprint task tracking.</li>
            <li>Data transformation and business logic reviews.</li>
            <li>CleverTap-to-Databricks data validation.</li>
            <li>Dashboard wireframes and visualisation design.</li>
            <li>Power BI dashboard testing and validation.</li>
            <li>Project progress tracking and delivery coordination.</li>
          </ul>
        </section>

        {/* Project Value */}
        <section>
          <h2 className="section-heading">Project Value</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            The initiative established a foundation for unified customer insights and advanced
            analytics across 3 brands and 11 markets.
            <br />
            It brought together data engineering, analytics and reporting requirements to support
            more consistent business intelligence and future predictive marketing capabilities.
          </p>
        </section>

        {/* Key Skills Demonstrated */}
        <section>
          <h2 className="section-heading">Key Skills Demonstrated</h2>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {SKILLS.map((skill) => (
              <div key={skill} className="skill-chip">
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Project Reflection */}
        <section>
          <h2 className="section-heading">Project Reflection</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            This project strengthened my ability to manage the intersection of business
            requirements, data engineering and analytics. It also gave me hands-on experience in
            investigating complex analytical data, validating information across platforms and
            translating business KPIs into meaningful dashboard experiences.
          </p>
        </section>

        <CaseStudyFooterNav currentId="americana" onNavigate={onNavigate} />
      </main>
    </div>
  );
}
