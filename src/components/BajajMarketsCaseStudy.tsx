import { ZoomIn } from 'lucide-react';
import { CaseStudyFooterNav } from './CaseStudyFooterNav';
import type { PageRoute } from './Navbar';

interface Props {
  onNavigate: (page: PageRoute) => void;
  onOpenLightbox: (src: string, alt: string) => void;
}

const SKILLS = [
  'Business Analysis',
  'Product Management',
  'Product Discovery',
  'AI/ML Solutioning',
  'Requirement Engineering',
  'Functional Design',
  'UI/UX',
  'Stakeholder Management',
  'Technical Coordination',
  'API Testing',
  'Integration',
  'Validation',
  'Project Management',
  'Martech Strategy',
];

const AI_CAPABILITIES = [
  {
    title: 'Customer Intelligence',
    desc: 'Using relevant customer information and insights to support more informed engagement decisions.',
  },
  {
    title: 'Predictive Intelligence',
    desc: 'Leveraging predictive capabilities to help understand customer behaviour and potential outcomes.',
  },
  {
    title: 'Campaign Execution',
    desc: 'Connecting marketing decisions with campaign operations and execution workflows.',
  },
  {
    title: 'Intelligent Decisioning',
    desc: 'Supporting more relevant and coordinated marketing decisions based on customer context and business objectives.',
  },
  {
    title: 'Content and AI Assistance',
    desc: 'Exploring AI-enabled capabilities to support content-related workflows and improve operational efficiency.',
  },
  {
    title: 'Performance and Feedback',
    desc: 'Using campaign responses and outcome information to evaluate performance and support continuous improvement.',
  },
];

export function BajajMarketsCaseStudy({ onNavigate, onOpenLightbox }: Props) {
  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#191100]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/10">
        <img
          src="/assets/portfolio/hero_home_bajaj.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.28]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#eef2f6]/88 via-[#f6f4f0]/75 to-[#f6f4f0]/68"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
          <h1 className="text-[1.65rem] sm:text-[2.2rem] font-extrabold tracking-tight text-black leading-[1.15]">
            BAJAJ MARKETS - AI-POWERED MARKETING DECISIONING PLATFORM
          </h1>
          <p className="mt-3 text-[1rem] sm:text-[1.22rem] font-medium text-[#191100]">
            Business Analysis <span className="text-[#191100]/45 mx-1">|</span> Product Strategy{' '}
            <span className="text-[#191100]/45 mx-1">|</span> AI/ML Solutioning{' '}
            <span className="text-[#191100]/45 mx-1">|</span> Product Design
          </p>
          <p className="mt-5 max-w-[1000px] text-[0.9rem] sm:text-[0.98rem] leading-[1.65] text-[#191100]/90">
            An AI-powered marketing decisioning platform designed to transform customer engagement
            through data-driven insights, predictive intelligence and personalised decision-making. I
            contributed across the product lifecycle, from business discovery and solutioning to
            product requirements, functional design, UI/UX, technical coordination and
            implementation validation, helping translate business objectives into an intelligent,
            outcome-driven solution.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 space-y-10">
        {/* The Business Context */}
        <section>
          <h2 className="section-heading">The Business Context</h2>
          <h3 className="mt-5 text-[1.15rem] font-bold text-[#191100]">
            Moving from fragmented campaigns to intelligent customer engagement
          </h3>
          <p className="mt-2.5 text-[0.86rem] leading-[1.65] text-[#191100]/88 max-w-[1060px]">
            Financial services businesses often engage customers through multiple products, teams
            and communication channels. When campaign activities operate independently, it can
            become challenging to maintain a cohesive customer experience, manage communication
            frequency and optimise marketing outcomes.
            <br />
            Bajaj Markets wanted to explore a more unified and intelligent approach to customer
            engagement.
            <br />
            The initiative focused on leveraging customer insights, predictive intelligence and
            automated decision-making together to support more relevant and effective marketing
            interactions.
          </p>

          <button
            type="button"
            onClick={() =>
              onOpenLightbox(
                '/assets/portfolio/bajaj_today_tomorrow.png',
                'TODAY (Current Workflow) vs TOMORROW (AI Decisioning Workflow)'
              )
            }
            className="group relative mt-7 block w-full max-w-[1040px] mx-auto bg-[#ffecdd] border border-[#e87d2a] overflow-hidden cursor-zoom-in"
          >
            <img
              src="/assets/portfolio/bajaj_today_tomorrow.png"
              alt="TODAY (Current Workflow) vs TOMORROW (AI Decisioning Workflow)"
              className="block w-full h-auto"
            />
            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 bg-black/70 px-2.5 py-1 text-[0.72rem] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="h-3.5 w-3.5" /> Zoom diagram
            </span>
          </button>
        </section>

        {/* The Product Vision */}
        <section>
          <h2 className="section-heading">The Product Vision</h2>
          <h3 className="mt-5 text-[1.15rem] font-bold text-[#191100]">
            Building a more intelligent marketing ecosystem
          </h3>
          <p className="mt-2 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            The vision was to create a platform that could use customer information and predictive
            intelligence to support better marketing decisions.
            <br />
            The proposed solution aimed to bring together:
          </p>
          <ul className="mt-2 space-y-1 text-[0.86rem] leading-[1.6] list-disc pl-5 text-[#191100]/88">
            <li>Customer intelligence and insights.</li>
            <li>Predictive decision support.</li>
            <li>Personalised customer engagement.</li>
            <li>Coordinated campaign execution.</li>
            <li>Marketing performance and outcome measurement.</li>
            <li>Governance and budget awareness.</li>
          </ul>
          <p className="mt-2.5 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            The goal was to move beyond isolated campaign execution towards a more connected,
            customer-centric marketing approach.
          </p>

          <button
            type="button"
            onClick={() =>
              onOpenLightbox(
                '/assets/portfolio/bajaj_agent_ecosystem.png',
                'The Complete Agent Ecosystem — Co-Pilot Agents, Core Decision Agents & Execution Agents'
              )
            }
            className="group relative mt-7 block w-full max-w-[920px] mx-auto bg-black overflow-hidden cursor-zoom-in rounded-[2px]"
          >
            <img
              src="/assets/portfolio/bajaj_agent_ecosystem.png"
              alt="The Complete Agent Ecosystem"
              className="block w-full h-auto"
            />
            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 bg-white/90 px-2.5 py-1 text-[0.72rem] font-semibold text-black opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="h-3.5 w-3.5" /> Zoom diagram
            </span>
          </button>
        </section>

        {/* My Role */}
        <section>
          <h2 className="section-heading">My Role – From Discovery to Product Development</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            My involvement started during the initial business discovery and solutioning phase and
            continued through product design, implementation coordination and validation.
          </p>

          <div className="mt-5 space-y-5 text-[0.85rem] leading-[1.62] text-[#191100]/88">
            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Business Discovery and Solutioning
              </h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-0.5">
                <li>Worked with client stakeholders over approximately 3–4 months during the initial discovery and solutioning phase.</li>
                <li>Understood business objectives, existing processes and operational challenges.</li>
                <li>Conducted discovery discussions to identify opportunities for intelligent marketing.</li>
                <li>Contributed to the proposed solution approach, solutioning deck and proposal.</li>
                <li>Participated in client pitch discussions and presentations.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Data and Campaign Discovery
              </h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-0.5">
                <li>Explored available data sources and identified relevant data requirements.</li>
                <li>Worked on understanding customer attributes, behavioural signals and business dependencies.</li>
                <li>Studied existing campaign processes, journeys and communication practices.</li>
                <li>Translated discovery findings into requirements for the proposed product.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Product and Functional Design
              </h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-0.5">
                <li>Defined functional requirements and expected product capabilities across the solution.</li>
                <li>Created end-to-end workflow and functional flow documentation.</li>
                <li>Prepared detailed functional specifications for engineering teams.</li>
                <li>Worked across data, predictive intelligence, decisioning, campaign execution and agent-related capabilities.</li>
                <li>Translated business expectations into clear, implementable requirements.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                UI/UX and Product Experience
              </h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-0.5">
                <li>Designed and finalised the platform UI.</li>
                <li>Defined screens, user flows and functional interactions.</li>
                <li>Improved user experience based on operational requirements.</li>
                <li>Coordinated with developers to translate the designs into the product.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Technical Coordination and Validation
              </h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-0.5">
                <li>Collaborated with engineering, data engineering and data science teams.</li>
                <li>Participated in technical discussions and API/integration planning.</li>
                <li>Personally performed API testing for campaign execution capabilities.</li>
                <li>Supported environment readiness and testing activities.</li>
                <li>Validated functionality against expected outputs.</li>
                <li>Participated in component-level testing, end-to-end validation and dry runs.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[1.02rem] font-bold text-[#191100]">
                Project Management and Documentation
              </h3>
              <p className="mt-1">Created and maintained key project artefacts, including:</p>
              <ul className="mt-1 list-disc pl-5 space-y-0.5">
                <li>Business Requirements Document (BRD).</li>
                <li>Product Requirements Document (PRD).</li>
                <li>Detailed functional and solution documentation.</li>
                <li>Agentic Playbook.</li>
                <li>Project timelines and milestone plans.</li>
                <li>Workflow and UI/UX documentation.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Product Experience and AI Capabilities */}
        <section>
          <h2 className="section-heading">Product Experience and AI Capabilities</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {AI_CAPABILITIES.map((cap) => (
              <div key={cap.title} className="space-y-1.5">
                <h3 className="text-[1.05rem] font-bold text-[#191100]">{cap.title}</h3>
                <p className="text-[0.83rem] leading-[1.6] text-[#191100]/85">{cap.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Collaboration and Product Delivery */}
        <section>
          <h2 className="section-heading">Collaboration and Product Delivery</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            A major part of this project involved bridging business expectations and technical
            implementation.
            <br />
            <br />I worked across client stakeholders, internal leadership, engineering, data
            engineering and data science teams to:
          </p>
          <ul className="mt-2.5 list-disc pl-5 space-y-1 text-[0.86rem] leading-[1.6] text-[#191100]/88">
            <li>Align business requirements with product capabilities.</li>
            <li>Clarify functional dependencies.</li>
            <li>Coordinate implementation discussions.</li>
            <li>Resolve requirement-level gaps.</li>
            <li>Validate outputs against expected functionality.</li>
            <li>Support testing and end-to-end dry runs.</li>
          </ul>
          <p className="mt-2.5 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            This required understanding both the business objective and the functional behaviour of
            different parts of the solution.
          </p>
        </section>

        {/* Current Project Status */}
        <section>
          <h2 className="section-heading">Current Project Status</h2>
          <p className="mt-3 text-[0.86rem] leading-[1.65] text-[#191100]/88">
            The project is currently progressing through testing, integration validation and
            end-to-end dry runs, with campaign execution preparation underway.
            <br />
            The next stage is to evaluate the solution through campaign runs and assess its
            performance against the intended business objectives.
            <br />
            Production impact and campaign performance outcomes are not yet being claimed.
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
            This project gave me the opportunity to contribute to a complex AI-driven product from
            its initial business understanding through solution design and implementation readiness.
            It strengthened my ability to connect business objectives with product capabilities,
            work across technical and non-technical teams, and translate complex requirements into
            structured, executable solutions.
          </p>
        </section>

        <CaseStudyFooterNav currentId="bajaj-markets" onNavigate={onNavigate} />
      </main>
    </div>
  );
}
