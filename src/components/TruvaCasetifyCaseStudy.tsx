import { BarChart3, ClipboardCheck, Lightbulb, Users } from 'lucide-react';
import { CaseStudyFooterNav } from './CaseStudyFooterNav';
import type { PageRoute } from './Navbar';

interface Props {
  onNavigate: (page: PageRoute) => void;
}

const CONTRIBUTION_GRID = [
  {
    icon: BarChart3,
    title: 'Business Analysis',
    bullets: [
      'Requirement gathering and documentation.',
      'Understanding business needs and translating them into actionable deliverables.',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Technical Project Coordination',
    bullets: [
      'Developer coordination and implementation tracking.',
      'Sprint planning, task tracking, timelines and dependency management.',
    ],
  },
  {
    icon: ClipboardCheck,
    title: 'Testing & Validation',
    bullets: [
      'Business test scenarios and test case preparation.',
      'Business-level testing and validation.',
      'Coordination of developer-led technical testing.',
    ],
  },
  {
    icon: Users,
    title: 'Stakeholder & Delivery Management',
    bullets: [
      'Client communication and progress reporting.',
      'Issue tracking and resolution coordination.',
      'Go-live readiness and delivery management.',
    ],
  },
];

const SKILLS = [
  'Business Analysis',
  'Technical Project Management',
  'Braze',
  'Netcore',
  'CRM Integration',
  'Marketing Automation',
  'Notion',
  'Data Migration Coordination',
  'Business Testing (QA)',
  'Stakeholder Management',
];

export function TruvaCasetifyCaseStudy({ onNavigate }: Props) {
  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#191100]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/10">
        <img
          src="/assets/portfolio/hero_truva_casetify.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.28]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f6f4f0]/86 via-[#f6f4f0]/76 to-[#d9e7ea]/65"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
          <h1 className="text-[1.65rem] sm:text-[2.2rem] font-extrabold tracking-tight text-black leading-[1.15]">
            TRUVA-CASETIFY - CRM &amp; MARKETING AUTOMATION INTEGRATIONS
          </h1>
          <p className="mt-3 text-[1rem] sm:text-[1.22rem] font-medium text-[#191100]">
            Business Analysis <span className="text-[#191100]/45 mx-1">|</span> Technical Project
            Management <span className="text-[#191100]/45 mx-1">|</span> Integration Delivery
          </p>
          <p className="mt-5 max-w-[1000px] text-[0.9rem] sm:text-[0.98rem] leading-[1.65] text-[#191100]/90">
            Two successful integration projects focused on connecting marketing platforms,
            streamlining customer data workflows and enabling compliant campaign execution.
            <br />
            My involvement covered two distinct client projects, each addressing a different
            business and technology requirement. Across both engagements, I worked between client
            stakeholders and development teams to translate business requirements into deliverables,
            coordinate implementation and support successful project delivery.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-8 space-y-10">
        {/* CASETIFY */}
        <article className="space-y-7">
          <div className="-mx-5 sm:-mx-8 bg-[#ffecdd] px-5 sm:px-8 py-5 border-y border-[#e87d2a]/20">
            <h2 className="text-[1.35rem] sm:text-[1.5rem] font-bold text-[#e87d2a]">
              Casetify — FTC DNC Compliance Automation
            </h2>
            <div className="mt-2 space-y-0.5 text-[0.86rem] leading-[1.55] text-[#191100]">
              <p>
                <strong>Platform:</strong> Braze
              </p>
              <p>
                <strong>Focus:</strong> Compliance Automation &amp; Subscription Management
              </p>
              <p>
                <strong>Status:</strong> Successfully Delivered
              </p>
            </div>
          </div>

          <section>
            <h3 className="section-heading">Business Context</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88 max-w-[980px]">
              The project focused on supporting FTC Do Not Call (DNC) compliance through an
              automated workflow integrated with Braze. The objective was to streamline
              compliance-related data processing, subscription updates and validation.
            </p>
          </section>

          <section>
            <h3 className="section-heading">Key Solution Capabilities</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
              <li>Compliance-related data processing.</li>
              <li>Braze subscription status updates.</li>
              <li>Compliance validation.</li>
              <li>Integration and pipeline testing.</li>
            </ul>
          </section>

          <section>
            <h3 className="section-heading">My Role &amp; Contributions</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
              <li>Gathered and documented business and compliance requirements through client discussions.</li>
              <li>Coordinated technical discussions between client stakeholders and development teams.</li>
              <li>Managed task planning, sprint tracking, timelines and dependencies.</li>
              <li>Coordinated implementation activities related to compliance data processing and subscription updates.</li>
              <li>Collaborated with a senior team member to prepare test scenarios and test cases.</li>
              <li>Performed business-level testing and supported pipeline validation alongside developers.</li>
              <li>Tracked issues, coordinated resolutions and shared delivery updates with stakeholders.</li>
              <li>Coordinated final testing, delivery readiness and go-live activities.</li>
            </ul>
          </section>

          <section>
            <h3 className="section-heading">Project Outcome</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              Successfully delivered the compliance automation integration, aligned with the
              client’s business requirements.
            </p>
          </section>
        </article>

        {/* TRUVA */}
        <article className="space-y-7 pt-4">
          <div className="-mx-5 sm:-mx-8 bg-[#ffecdd] px-5 sm:px-8 py-5 border-y border-[#e87d2a]/20">
            <h2 className="text-[1.35rem] sm:text-[1.5rem] font-bold text-[#e87d2a]">
              Truva — Zoho CRM + Netcore Integration
            </h2>
            <div className="mt-2 space-y-0.5 text-[0.86rem] leading-[1.55] text-[#191100]">
              <p>
                <strong>Platform:</strong> Zoho CRM, Netcore
              </p>
              <p>
                <strong>Focus:</strong> Integration, Data Migration &amp; Campaign Activation
              </p>
              <p>
                <strong>Status:</strong> Successfully Delivered
              </p>
            </div>
          </div>

          <section>
            <h3 className="section-heading">Business Context</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88 max-w-[980px]">
              The project focused on integrating Zoho CRM with Netcore to support customer data
              synchronisation and marketing campaign activation. The scope included historical
              customer data migration and real-time data synchronisation between the platforms.
            </p>
          </section>

          <section>
            <h3 className="section-heading">Key Solution Capabilities</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
              <li>Zoho CRM and Netcore integration.</li>
              <li>Historical customer data migration.</li>
              <li>Real-time customer data synchronisation.</li>
              <li>Marketing campaign activation enablement.</li>
              <li>Business validation of integrated workflows.</li>
            </ul>
          </section>

          <section>
            <h3 className="section-heading">My Role &amp; Contributions</h3>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
              <li>Gathered and documented client requirements and business expectations.</li>
              <li>Coordinated integration discussions between client stakeholders and development teams.</li>
              <li>Managed project planning, task allocation, sprint tracking, timelines and dependencies.</li>
              <li>Coordinated historical customer data migration and real-time synchronisation activities.</li>
              <li>Monitored implementation progress and coordinated issue resolution with developers.</li>
              <li>Conducted business testing to validate integration outcomes against business requirements.</li>
              <li>Supported technical testing conducted primarily by developers.</li>
              <li>Coordinated campaign activation readiness, final validation and go-live activities.</li>
              <li>Managed client communication, progress updates and delivery tracking.</li>
            </ul>
          </section>

          <section>
            <h3 className="section-heading">Project Outcome</h3>
            <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
              Successfully delivered the Zoho CRM–Netcore integration, enabling the intended
              customer data workflows and supporting marketing campaign activation.
            </p>
          </section>
        </article>

        {/* My Contribution Across Both Projects */}
        <section className="pt-2">
          <h2 className="section-heading">My Contribution Across Both Projects</h2>
          <p className="mt-3 text-[0.86rem] text-[#191100]/88">
            My role focused on bridging business requirements and technical execution, ensuring
            alignment between clients and development teams throughout the delivery lifecycle.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {CONTRIBUTION_GRID.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#ffecdd] text-[#e87d2a] shrink-0">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <h3 className="text-[1.05rem] font-bold text-[#191100]">{item.title}</h3>
                  </div>
                  <ul className="list-disc pl-12 space-y-0.5 text-[0.84rem] leading-[1.6] text-[#191100]/85">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Key Skills & Tools */}
        <section>
          <h2 className="section-heading">Key Skills &amp; Tools</h2>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {SKILLS.map((skill) => (
              <div key={skill} className="skill-chip">
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Key Takeaway */}
        <section>
          <h2 className="section-heading">Key Takeaway</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            These projects strengthened my experience in managing cross-functional technology
            delivery, translating business requirements into coordinated implementation activities
            and ensuring that integrated solutions met business expectations.
          </p>
        </section>

        <CaseStudyFooterNav currentId="truva-casetify" onNavigate={onNavigate} />
      </main>

      {/* Full-width bottom Gantt banner matching PDF Page 5 */}
      <div className="w-full h-[220px] sm:h-[290px] overflow-hidden border-t border-black/10">
        <img
          src="/assets/portfolio/banner_truva_gantt.jpg"
          alt="Project planning Gantt timeline visual"
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  );
}
