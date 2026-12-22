import {
  BarChart3,
  Globe2,
  Lightbulb,
  Mail,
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
    title: 'Email Development & Personalisation',
    bullets: [
      'Worked extensively with Salesforce Marketing Cloud Content Studio and Email Studio.',
      'Created dynamic email templates from scratch.',
      'Used AMPscript for personalised and dynamic email content.',
      'Prepared creative briefs based on campaign requirements.',
      'Coordinated creative requirements across 7–8 countries, including language and content localisation.',
    ],
  },
  {
    title: 'Data Extraction & Audience Preparation',
    bullets: [
      'Extracted campaign and audience data using SQL queries.',
      'Prepared and organised audience data for campaign execution.',
      'Performed data checks and testing before scheduling campaigns.',
      'Ensured the required audience and personalised content were aligned with campaign requirements.',
    ],
  },
  {
    title: 'Journey Strategy & Implementation',
    bullets: [
      'Planned donor communication journeys based on lifecycle stages and engagement objectives.',
      'Created journey flows and mapped corresponding email creatives.',
      'Personally built and configured approximately 50 journeys using SFMC Journey Builder.',
      'Configured entry criteria, decision splits, email activities and journey scheduling.',
      'Followed standardised naming conventions across journeys.',
      'Worked on onboarding, cash-to-pledge, pledge-to-cash, renewal and retention journeys.',
    ],
  },
  {
    title: 'Campaign Execution & Optimisation',
    bullets: [
      'Scheduled and executed email campaigns.',
      'Worked on A/B testing and best-time-to-send approaches.',
      'Explored Next Best Action approaches to support relevant donor communication.',
      'Monitored journey performance and made campaign improvements based on results.',
    ],
  },
  {
    title: 'Reporting & Performance Analysis',
    bullets: [
      'Created campaign reporting dashboards.',
      'Analysed email delivery, open rates, click-through rates and bounce rates.',
      'Monitored journey and campaign performance.',
      'Tracked donation-related outcomes to evaluate engagement effectiveness.',
    ],
  },
  {
    title: 'Forms & Response Collection',
    bullets: [
      'Worked on form-based communication workflows.',
      'Supported response collection and the use of submitted information in donor engagement activities.',
    ],
  },
];

const CAPABILITIES = [
  {
    icon: Mail,
    title: 'Personalised Email Communication',
    desc: 'Dynamic email templates with AMPscript-based personalisation and country-specific content.',
  },
  {
    icon: Workflow,
    title: 'Automated Donor Journeys',
    desc: 'Approximately 50 configured journeys supporting different donor lifecycle stages.',
  },
  {
    icon: Globe2,
    title: 'Multi-Country Campaign Execution',
    desc: 'Coordinated campaign content and language requirements across 7–8 countries.',
  },
  {
    icon: Lightbulb,
    title: 'Campaign Optimisation',
    desc: 'A/B testing, send-time optimisation and journey performance monitoring.',
  },
  {
    icon: BarChart3,
    title: 'Reporting & Insights',
    desc: 'Campaign dashboards and analysis of email engagement and donation-related outcomes.',
  },
];

const SKILLS = [
  'Salesforce Marketing Cloud',
  'Email Studio',
  'Content Studio',
  'Journey Builder',
  'AMPscript',
  'Basic SQL',
  'Email Marketing',
  'Customer Journey Automation',
  'Audience Segmentation',
  'A/B Testing',
  'Send Time Optimisation',
  'Campaign Reporting',
  'Dashboard Creation',
  'Donor Retention',
  'Campaign Optimisation',
];

export function UnicefCaseStudy({ onNavigate, onOpenLightbox }: Props) {
  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#191100]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/10">
        <img
          src="/assets/portfolio/hero_unicef.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.30]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#eef2f6]/86 via-[#f6f4f0]/76 to-[#eef2f6]/70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
          <h1 className="text-[1.65rem] sm:text-[2.2rem] font-extrabold tracking-tight text-black leading-[1.15]">
            UNICEF - DONOR ENGAGEMENT &amp; RETENTION AUTOMATION
          </h1>
          <p className="mt-3 text-[1rem] sm:text-[1.22rem] font-medium text-[#191100]">
            Salesforce Marketing Cloud <span className="text-[#191100]/45 mx-1">|</span> Email
            Marketing <span className="text-[#191100]/45 mx-1">|</span> Journey Automation{' '}
            <span className="text-[#191100]/45 mx-1">|</span> Personalisation
          </p>
          <p className="mt-5 max-w-[1000px] text-[0.9rem] sm:text-[0.98rem] leading-[1.65] text-[#191100]/90">
            Supporting donor engagement across 7–8 countries through Salesforce Marketing Cloud,
            with personalised email campaigns and approximately 50 automated customer journeys. My
            contribution covered email development, AMPscript personalisation, journey building,
            campaign optimisation and performance reporting. The work focused on strengthening donor
            retention, improving engagement throughout the donor lifecycle and encouraging continued
            contributions through relevant, timely communication.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 space-y-10">
        {/* The Business Context */}
        <section>
          <h2 className="section-heading">The Business Context</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88 max-w-[1040px]">
            UNICEF’s donor engagement activities required consistent and personalised communication
            across multiple countries, with different language and creative requirements.
            <br />
            The focus was on strengthening donor relationships through structured communication
            journeys, improving donor retention and encouraging continued donations.
            <br />
            With approximately 50 customer journeys across different donor lifecycle stages, the
            initiative required coordinated campaign planning, content personalisation, audience
            management and automated communication.
          </p>
        </section>

        {/* Campaign & Journey Objectives */}
        <section>
          <h2 className="section-heading">Campaign &amp; Journey Objectives</h2>
          <p className="mt-3 text-[0.86rem] text-[#191100]/88">
            The engagement programme focused on:
          </p>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
            <li>Strengthening donor engagement and retention.</li>
            <li>Supporting new donor onboarding.</li>
            <li>Encouraging transitions between cash and pledge donation models.</li>
            <li>Supporting pledge renewals and continued contributions.</li>
            <li>Delivering personalised communication across multiple countries.</li>
            <li>Improving campaign effectiveness through testing and optimisation.</li>
          </ul>

          <h3 className="mt-6 text-[1.05rem] font-bold text-[#191100]">
            Key Journey Categories
          </h3>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
            <li>New Donor / Onboarding Journey</li>
            <li>Active Donor Journey</li>
            <li>Cash-to-Pledge Journey</li>
            <li>Pledge-to-Cash Journey</li>
            <li>Renewal Journey</li>
            <li>Retention Journey</li>
          </ul>
        </section>

        {/* My Role & Contributions */}
        <section>
          <h2 className="section-heading">My Role &amp; Contributions</h2>
          <p className="mt-3 text-[0.86rem] text-[#191100]/88">
            I worked on the project as part of the SFMC campaign and journey execution team, with
            hands-on involvement in email development, data preparation, journey configuration and
            optimisation.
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
          </div>
        </section>

        {/* Key Capabilities Delivered */}
        <section>
          <h2 className="section-heading">Key Capabilities Delivered</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {CAPABILITIES.map((item) => {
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
            <li>Dynamic email templates created from scratch.</li>
            <li>AMPscript-based personalisation.</li>
            <li>Country-specific creative briefs and email content.</li>
            <li>SQL-based audience extraction and preparation.</li>
            <li>Approximately 50 SFMC journeys.</li>
            <li>Journey flows and naming conventions.</li>
            <li>Campaign scheduling and optimisation.</li>
            <li>Reporting dashboards and performance analysis.</li>
          </ul>
        </section>

        {/* Project Value */}
        <section>
          <h2 className="section-heading">Project Value</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            The engagement programme supported a structured and automated approach to donor
            communication across multiple countries.
            <br />
            It enabled personalised email engagement, lifecycle-based donor journeys and continuous
            campaign performance monitoring, supporting UNICEF’s broader donor retention and
            donation engagement objectives.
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

        {/* Project Reflection + Evidence Screenshots */}
        <section>
          <h2 className="section-heading">Project Reflection</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88 max-w-[1000px]">
            This project gave me hands-on experience across the complete SFMC email marketing
            lifecycle, from data extraction and dynamic email development to journey automation,
            campaign execution and performance optimisation.
            <br />
            Working across multiple countries and approximately 50 donor journeys strengthened my
            understanding of lifecycle marketing, personalisation and retention-focused CRM
            strategy.
          </p>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  '/assets/portfolio/unicef_email_table.png',
                  'Email Performance Dashboard — Revenue & Contribution vs Goal / vs 2023 (monetary values blurred for confidentiality)'
                )
              }
              className="group relative lg:col-span-9 flex items-center justify-center bg-white border border-[#e87d2a] p-2 cursor-zoom-in overflow-hidden"
            >
              <img
                src="/assets/portfolio/unicef_email_table.png"
                alt="UNICEF Email Revenue and Contribution Performance Table"
                className="w-full h-auto object-contain"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 bg-black/75 px-2.5 py-1 text-[0.72rem] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-3.5 w-3.5" /> Zoom report
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  '/assets/portfolio/unicef_email_creative.png',
                  'UNICEF Dynamic Personalised Email Creative (AMPscript)'
                )
              }
              className="group relative lg:col-span-3 flex items-center justify-center bg-white border border-[#e87d2a] p-2 cursor-zoom-in overflow-hidden"
            >
              <img
                src="/assets/portfolio/unicef_email_creative.png"
                alt="UNICEF Dynamic Personalised Email Template"
                className="max-h-[360px] w-auto object-contain"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 bg-black/75 px-2.5 py-1 text-[0.72rem] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-3.5 w-3.5" /> Zoom email
              </span>
            </button>
          </div>
        </section>

        <CaseStudyFooterNav currentId="unicef" onNavigate={onNavigate} />
      </main>
    </div>
  );
}
