import {
  BarChart3,
  Globe2,
  Lightbulb,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { CaseStudyFooterNav } from './CaseStudyFooterNav';
import type { PageRoute } from './Navbar';

interface Props {
  onNavigate: (page: PageRoute) => void;
}

const OVERVIEW_ROWS = [
  { client: 'Giva', migration: 'Contlo + MoEngage → CleverTap', scope: '52 journeys' },
  { client: 'Gynoveda', migration: 'Growlytics → MoEngage', scope: '~45 identified; 37 prioritised' },
  { client: 'Club Mahindra', migration: 'Salesforce Marketing Cloud → CleverTap', scope: '4–5 large lifecycle flows' },
  { client: 'Akasa', migration: 'WebEngage → MoEngage', scope: '25–30 journeys' },
];

const GIVA_JOURNEY_COVERAGE = [
  {
    icon: BarChart3,
    title: 'Acquisition & Onboarding',
    bullets: [
      'New customer and 360-day engagement journeys.',
      'Online and offline customer engagement.',
      'Welcome communication and sign-up nudges.',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'Cart & Checkout Recovery',
    bullets: [
      'Abandoned cart and checkout journeys.',
      'Omnichannel cart recovery.',
      'Buy-now and checkout follow-up communication.',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Browsing & Product Engagement',
    bullets: [
      'Viewed product and personalised browsing journeys.',
      'Browser abandonment.',
      'Product-specific engagement flows.',
    ],
  },
  {
    icon: Globe2,
    title: 'Post-Purchase & Customer Experience',
    bullets: [
      'Order placed and order delivery communication.',
      'Partial fulfilment updates.',
      'Store NPS and customer feedback journeys.',
    ],
  },
  {
    icon: Star,
    title: 'Retention & Cross-Selling',
    bullets: [
      'Gold and Silver customer engagement.',
      'NPS and lifecycle feedback journeys.',
      'Product-based cross-selling for pendants, earrings, bracelets, anklets and rings.',
      'Price-drop and replenishment-related communication.',
    ],
  },
];

const GIVA_CHANNELS = ['WhatsApp', 'Push Notification', 'SMS', 'Email', 'Web Push'];

const PLATFORMS = ['CleverTap', 'MoEngage', 'SFMC', 'WebEngage', 'Growlytics', 'Contlo'];

export function MigrationAutomationCaseStudy({ onNavigate }: Props) {
  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#191100]">
      {/* Hero with subtle neutral geometric backdrop matching PDF Page 6 */}
      <section className="relative overflow-hidden border-b border-black/10 bg-[#e6e7e3]">
        <img
          src="/assets/portfolio/hero_migration.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.16] grayscale"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#e8e9e4]/90 via-[#ecece7]/84 to-[#e2e3de]/80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
          <h1 className="text-[1.6rem] sm:text-[2.15rem] font-extrabold tracking-tight text-black leading-[1.15]">
            CUSTOMER JOURNEY MIGRATION &amp; MARKETING AUTOMATION TRANSFORMATION
          </h1>
          <p className="mt-3 text-[1rem] sm:text-[1.22rem] font-medium text-[#191100]">
            Martech Migration <span className="text-[#191100]/45 mx-1">|</span> Customer Lifecycle
            Automation <span className="text-[#191100]/45 mx-1">|</span> Omnichannel Journey
            Orchestration
          </p>
          <p className="mt-5 max-w-[1040px] text-[0.9rem] sm:text-[0.98rem] leading-[1.65] text-[#191100]/90">
            A multi-client portfolio of marketing automation migrations focused on transitioning
            customer journeys, preserving existing business workflows and building scalable
            omnichannel engagement experiences.
            <br />
            The engagements covered four clients – Giva, Gynoveda, Club Mahindra and Akasa –
            involving migrations across multiple marketing automation platforms and diverse customer
            lifecycle use cases.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 space-y-10">
        {/* Project Overview Table */}
        <section>
          <h2 className="section-heading">Project Overview</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[0.86rem]">
              <thead>
                <tr className="bg-[#ffecdd] text-[#191100]">
                  <th className="py-3 px-4 font-bold">Client</th>
                  <th className="py-3 px-4 font-bold">Migration</th>
                  <th className="py-3 px-4 font-bold">Journey Scope</th>
                </tr>
              </thead>
              <tbody>
                {OVERVIEW_ROWS.map((row) => (
                  <tr
                    key={row.client}
                    className="border-b border-[#191100]/10 text-[#191100]/90"
                  >
                    <td className="py-3 px-4 font-medium">{row.client}</td>
                    <td className="py-3 px-4">{row.migration}</td>
                    <td className="py-3 px-4 tabular-nums">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* My Role & Responsibilities */}
        <section>
          <h2 className="section-heading">My Role &amp; Responsibilities</h2>
          <p className="mt-3 text-[0.86rem] text-[#191100]/88">
            Coordinated end-to-end journey migration delivery across discovery, documentation,
            platform execution and validation:
          </p>
          <ul className="mt-2.5 list-disc pl-5 space-y-1 text-[0.85rem] leading-[1.6] text-[#191100]/88">
            <li><strong>Journey Discovery:</strong> Reviewed existing journeys, campaign workflows, triggers, audience conditions and communication requirements.</li>
            <li><strong>Documentation:</strong> Documented journey logic, business requirements, channel mapping and migration specifications.</li>
            <li><strong>Migration Planning:</strong> Supported migration scope assessment, journey prioritisation and implementation planning.</li>
            <li><strong>Platform Coordination:</strong> Coordinated with technical teams on journey configuration and implementation across destination platforms.</li>
            <li><strong>Testing &amp; Validation:</strong> Reviewed migrated workflows against existing business requirements and supported business testing.</li>
            <li><strong>Delivery Coordination:</strong> Tracked migration progress, dependencies, issues and implementation activities through delivery.</li>
          </ul>
        </section>

        {/* GIVA */}
        <article className="space-y-7">
          <div className="-mx-5 sm:-mx-8 bg-[#ffecdd] px-5 sm:px-8 py-5 border-y border-[#e87d2a]/20">
            <h2 className="text-[1.35rem] sm:text-[1.5rem] font-bold text-[#e87d2a]">
              Giva — Omnichannel Journey Migration
            </h2>
            <div className="mt-2 space-y-0.5 text-[0.86rem] leading-[1.55] text-[#191100]">
              <p><strong>Migration:</strong> Contlo + MoEngage → CleverTap</p>
              <p><strong>Scope:</strong> 52 journeys</p>
              <p><strong>Status:</strong> Successfully Delivered</p>
            </div>
          </div>

          <section>
            <h3 className="section-heading">Business Context</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88 max-w-[1000px]">
              The project involved consolidating existing customer engagement journeys from Contlo
              and MoEngage into CleverTap. The migration covered multiple customer lifecycle stages,
              including acquisition, browsing, cart abandonment, purchase, post-purchase engagement,
              cross-selling and customer feedback.
            </p>
          </section>

          <section>
            <h3 className="section-heading">Journey Coverage</h3>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
              {GIVA_JOURNEY_COVERAGE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#ffecdd] text-[#e87d2a] shrink-0">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                      </span>
                      <h4 className="text-[0.98rem] font-bold text-[#191100]">{item.title}</h4>
                    </div>
                    <ul className="list-disc pl-12 space-y-0.5 text-[0.82rem] leading-[1.58] text-[#191100]/85">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <h4 className="text-[1rem] font-bold text-[#191100]">Channel Coverage</h4>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {GIVA_CHANNELS.map((ch) => (
                  <div key={ch} className="skill-chip">
                    {ch}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h3 className="section-heading">My Role &amp; Contributions</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.85rem] leading-[1.6] text-[#191100]/88">
              <li>Reviewed existing journeys across Contlo and MoEngage.</li>
              <li>Documented journey triggers, conditions, audience requirements and channel mapping.</li>
              <li>Supported migration planning and prioritisation of the 52 journeys.</li>
              <li>Coordinated journey configuration and implementation activities in CleverTap.</li>
              <li>Validated migrated journey flows against business requirements.</li>
              <li>Supported testing, issue tracking and resolution coordination.</li>
              <li>Coordinated delivery activities through successful completion.</li>
            </ul>
          </section>

          <section>
            <h3 className="section-heading">Project Outcome</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              Successfully delivered the migration scope of 52 customer journeys into CleverTap,
              covering multiple customer lifecycle stages and communication channels.
            </p>
          </section>
        </article>

        {/* GYNOVEDA */}
        <article className="space-y-7 pt-3">
          <div className="-mx-5 sm:-mx-8 bg-[#ffecdd] px-5 sm:px-8 py-5 border-y border-[#e87d2a]/20">
            <h2 className="text-[1.35rem] sm:text-[1.5rem] font-bold text-[#e87d2a]">
              Gynoveda — Customer Journey Migration
            </h2>
            <div className="mt-2 space-y-0.5 text-[0.86rem] leading-[1.55] text-[#191100]">
              <p><strong>Migration:</strong> Growlytics → MoEngage</p>
              <p><strong>Scope:</strong> 45 journeys</p>
              <p><strong>Status:</strong> Successfully Delivered</p>
            </div>
          </div>

          <section>
            <h3 className="section-heading">Business Context</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              The project focused on migrating existing customer engagement journeys from Growlytics
              to MoEngage. The engagement involved reviewing existing automation workflows,
              understanding journey requirements and prioritising journeys for migration.
            </p>
          </section>

          <section>
            <h3 className="section-heading">My Contributions</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.85rem] leading-[1.6] text-[#191100]/88">
              <li>Reviewed existing journeys and documented their triggers, conditions and communication workflows.</li>
              <li>Supported journey assessment and migration prioritisation.</li>
              <li>Coordinated migration requirements and implementation activities in MoEngage.</li>
              <li>Worked with teams on journey configuration and business validation.</li>
              <li>Supported testing, issue tracking and resolution coordination.</li>
              <li>Monitored migration progress and coordinated delivery activities.</li>
            </ul>
          </section>

          <section>
            <h3 className="section-heading">Project Outcome</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              Successfully delivered the prioritised journey migration scope in MoEngage, aligned
              with the identified business requirements.
            </p>
          </section>
        </article>

        {/* CLUB MAHINDRA */}
        <article className="space-y-7 pt-3">
          <div className="-mx-5 sm:-mx-8 bg-[#ffecdd] px-5 sm:px-8 py-5 border-y border-[#e87d2a]/20">
            <h2 className="text-[1.35rem] sm:text-[1.5rem] font-bold text-[#e87d2a]">
              Club Mahindra — Customer Lifecycle Journey Migration
            </h2>
            <div className="mt-2 space-y-0.5 text-[0.86rem] leading-[1.55] text-[#191100]">
              <p><strong>Migration:</strong> Salesforce Marketing Cloud → CleverTap</p>
              <p><strong>Scope:</strong> 4–5 large customer lifecycle flows</p>
              <p><strong>Status:</strong> Ongoing client engagement (Managed Services)</p>
            </div>
          </div>

          <section>
            <h3 className="section-heading">Business Context</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              The engagement involved transitioning existing customer lifecycle journeys from
              Salesforce Marketing Cloud to CleverTap.
              <br />
              Unlike smaller standalone journeys, this project involved larger and interconnected
              customer lifecycle flows requiring an understanding of the broader customer engagement
              process and the translation of existing workflows into the target platform.
            </p>
          </section>

          <section>
            <h3 className="section-heading">My Contribution</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.85rem] leading-[1.6] text-[#191100]/88">
              <li>Contributed to discovery and understanding of existing customer lifecycle workflows.</li>
              <li>Reviewed existing journey structures and business requirements.</li>
              <li>Supported migration planning and documentation.</li>
              <li>Coordinated requirements and discussions around journey implementation.</li>
              <li>Contributed to migration activities involving larger lifecycle flows.</li>
            </ul>
          </section>

          <section>
            <h3 className="section-heading">Project Note</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              My involvement was during the earlier project activities. The client engagement
              remains ongoing, with subsequent delivery activities being handled by other team
              members.
            </p>
          </section>
        </article>

        {/* AKASA */}
        <article className="space-y-7 pt-3">
          <div className="-mx-5 sm:-mx-8 bg-[#ffecdd] px-5 sm:px-8 py-5 border-y border-[#e87d2a]/20">
            <h2 className="text-[1.35rem] sm:text-[1.5rem] font-bold text-[#e87d2a]">
              Akasa — Customer Journey Migration
            </h2>
            <div className="mt-2 space-y-0.5 text-[0.86rem] leading-[1.55] text-[#191100]">
              <p><strong>Migration:</strong> WebEngage → MoEngage</p>
              <p><strong>Scope:</strong> 25–30 customer lifecycle flows</p>
              <p><strong>Status:</strong> Ongoing client engagement (Managed Services)</p>
            </div>
          </div>

          <section>
            <h3 className="section-heading">Business Context</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              The project focused on migrating existing customer engagement journeys from WebEngage
              to MoEngage, transitioning established campaign workflows while maintaining their
              intended business logic and customer communication flows.
            </p>
          </section>

          <section>
            <h3 className="section-heading">My Contribution</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.85rem] leading-[1.6] text-[#191100]/88">
              <li>Conducted journey discovery and reviewed existing automation workflows.</li>
              <li>Documented journey requirements, triggers, conditions and communication channels.</li>
              <li>Supported migration planning and coordination.</li>
              <li>Coordinated journey configuration and implementation activities with technical teams.</li>
              <li>Validated migrated workflows against business requirements.</li>
              <li>Supported testing, issue tracking and resolution coordination.</li>
              <li>Monitored migration progress and coordinated delivery activities.</li>
            </ul>
          </section>
        </article>

        {/* Platforms & Technologies */}
        <section className="pt-2">
          <h2 className="section-heading">Platforms &amp; Technologies across all project</h2>
          <div className="mt-5">
            <h3 className="text-[1rem] font-bold text-[#191100]">Marketing Automation Platforms</h3>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {PLATFORMS.map((p) => (
                <div key={p} className="skill-chip">
                  {p}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-[1rem] font-bold text-[#191100]">Communication Channels</h3>
            <p className="mt-2 text-[0.88rem] font-semibold text-[#191100]">
              WhatsApp <span className="text-[#191100]/45 mx-1">|</span> Email{' '}
              <span className="text-[#191100]/45 mx-1">|</span> SMS{' '}
              <span className="text-[#191100]/45 mx-1">|</span> Push Notifications{' '}
              <span className="text-[#191100]/45 mx-1">|</span> Web Push{' '}
              <span className="text-[#191100]/45 mx-1">|</span> Webhooks{' '}
              <span className="text-[#191100]/45 mx-1">|</span> RCS{' '}
              <span className="text-[#191100]/45 mx-1">|</span> In-App{' '}
              <span className="text-[#191100]/45 mx-1">|</span> Web Personalization
            </p>
          </div>
        </section>

        <CaseStudyFooterNav currentId="migration-automation" onNavigate={onNavigate} />
      </main>
    </div>
  );
}
