import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, ChevronDown, Copy, Linkedin, Mail, Menu, Phone, X } from 'lucide-react';

export type PageRoute =
  | 'home'
  | 'bajaj-markets'
  | 'americana'
  | 'unicef'
  | 'truva-casetify'
  | 'migration-automation';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/madhurikurhade126/';
export const EMAIL_ADDRESS = 'madhurikurhade13@gmail.com';
export const PHONE_NUMBER = '+919359788804';
export const PHONE_DISPLAY = '+91 93597 88804';

export const CASE_STUDY_TABS: { id: Exclude<PageRoute, 'home'>; label: string }[] = [
  { id: 'bajaj-markets', label: 'Bajaj Markets' },
  { id: 'americana', label: 'Americana' },
  { id: 'unicef', label: 'Unicef' },
  { id: 'truva-casetify', label: 'Truva-Casetify' },
  { id: 'migration-automation', label: 'Migration & Automation' },
];

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type ContactPopover = 'email' | 'phone' | null;

function ContactIconActions() {
  const [openPopover, setOpenPopover] = useState<ContactPopover>(null);
  const [copied, setCopied] = useState<ContactPopover>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleCopy = async (kind: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Fallback ignored in restricted contexts
    }
  };

  return (
    <div ref={containerRef} className="relative flex items-center gap-4 shrink-0">
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        title="LinkedIn: madhurikurhade126"
        className="text-white hover:text-[#e87d2a] transition-colors"
      >
        <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </a>

      <button
        type="button"
        onClick={() => setOpenPopover((prev) => (prev === 'email' ? null : 'email'))}
        aria-label={`Email: ${EMAIL_ADDRESS}`}
        title={`Email: ${EMAIL_ADDRESS}`}
        className={`transition-colors cursor-pointer ${
          openPopover === 'email' ? 'text-[#e87d2a]' : 'text-white hover:text-[#e87d2a]'
        }`}
      >
        <Mail className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </button>

      <button
        type="button"
        onClick={() => setOpenPopover((prev) => (prev === 'phone' ? null : 'phone'))}
        aria-label={`Phone: ${PHONE_DISPLAY}`}
        title={`Phone: ${PHONE_DISPLAY}`}
        className={`transition-colors cursor-pointer ${
          openPopover === 'phone' ? 'text-[#e87d2a]' : 'text-white hover:text-[#e87d2a]'
        }`}
      >
        <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </button>

      {openPopover === 'email' && (
        <div className="absolute right-0 top-9 z-50 w-72 rounded bg-white p-3.5 text-[#191100] shadow-xl border border-[#e87d2a]/40">
          <p className="text-[0.72rem] font-bold uppercase tracking-wide text-[#e87d2a]">
            Email Address
          </p>
          <p className="mt-1 text-[0.84rem] font-semibold break-all select-all">
            {EMAIL_ADDRESS}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="flex-1 rounded bg-[#e87d2a] px-3 py-1.5 text-center text-[0.76rem] font-semibold text-white hover:bg-[#d06b1f] transition-colors"
            >
              Send Email
            </a>
            <button
              type="button"
              onClick={() => handleCopy('email', EMAIL_ADDRESS)}
              className="inline-flex items-center gap-1 rounded border border-[#e87d2a] px-2.5 py-1.5 text-[0.76rem] font-semibold text-[#191100] hover:bg-[#ffecdd] transition-colors cursor-pointer"
            >
              {copied === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {openPopover === 'phone' && (
        <div className="absolute right-0 top-9 z-50 w-64 rounded bg-white p-3.5 text-[#191100] shadow-xl border border-[#e87d2a]/40">
          <p className="text-[0.72rem] font-bold uppercase tracking-wide text-[#e87d2a]">
            Mobile Number
          </p>
          <p className="mt-1 text-[0.88rem] font-semibold tabular-nums select-all">
            {PHONE_DISPLAY}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex-1 rounded bg-[#e87d2a] px-3 py-1.5 text-center text-[0.76rem] font-semibold text-white hover:bg-[#d06b1f] transition-colors"
            >
              Call Now
            </a>
            <button
              type="button"
              onClick={() => handleCopy('phone', PHONE_NUMBER)}
              className="inline-flex items-center gap-1 rounded border border-[#e87d2a] px-2.5 py-1.5 text-[0.76rem] font-semibold text-[#191100] hover:bg-[#ffecdd] transition-colors cursor-pointer"
            >
              {copied === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioMenuOpen, setPortfolioMenuOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const portfolioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (portfolioRef.current && !portfolioRef.current.contains(e.target as Node)) {
        setPortfolioMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPortfolioMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (currentPage === 'home') {
    return (
      <header className="sticky top-0 z-50 w-full bg-black text-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              setMobileOpen(false);
              setPortfolioMenuOpen(false);
            }}
            className="text-left text-[1.05rem] font-semibold tracking-tight text-white hover:text-[#e87d2a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Madhuri Kurhade
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[0.95rem]">
            <button
              type="button"
              onClick={() => {
                setPortfolioMenuOpen(false);
                onNavigate('home', 'top');
              }}
              className="font-bold text-white hover:text-[#e87d2a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>

            <div ref={portfolioRef} className="relative">
              <button
                type="button"
                onClick={() => setPortfolioMenuOpen((prev) => !prev)}
                aria-expanded={portfolioMenuOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  portfolioMenuOpen ? 'text-[#e87d2a]' : 'text-white/90 hover:text-[#e87d2a]'
                }`}
              >
                <span>Portfolio</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    portfolioMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {portfolioMenuOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-9 z-50 w-52 rounded bg-white py-1.5 text-[#191100] shadow-xl border border-[#e87d2a]/40"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setPortfolioMenuOpen(false);
                      onNavigate('home', 'portfolio');
                    }}
                    className="block w-full px-4 py-2.5 text-left text-[0.86rem] font-semibold text-[#191100] hover:bg-[#ffecdd] hover:text-[#e87d2a] transition-colors cursor-pointer"
                  >
                    Project Summary
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setPortfolioMenuOpen(false);
                      onNavigate('bajaj-markets');
                    }}
                    className="block w-full px-4 py-2.5 text-left text-[0.86rem] font-semibold text-[#191100] hover:bg-[#ffecdd] hover:text-[#e87d2a] transition-colors cursor-pointer border-t border-black/5"
                  >
                    Project Details
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setPortfolioMenuOpen(false);
                onNavigate('home', 'about');
              }}
              className="font-medium text-white/90 hover:text-[#e87d2a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
          </nav>

          <div className="hidden md:flex">
            <ContactIconActions />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden text-white p-1.5 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-white/15 bg-black px-5 py-4 space-y-3">
            <div className="flex flex-col gap-2.5 text-sm">
              <button
                type="button"
                onClick={() => {
                  onNavigate('home', 'top');
                  setMobileOpen(false);
                }}
                className="text-left font-semibold text-white hover:text-[#e87d2a] py-1"
              >
                Home
              </button>

              <div>
                <button
                  type="button"
                  onClick={() => setMobilePortfolioOpen((prev) => !prev)}
                  aria-expanded={mobilePortfolioOpen}
                  className="flex w-full items-center justify-between text-left font-medium text-white/90 hover:text-[#e87d2a] py-1"
                >
                  <span>Portfolio</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      mobilePortfolioOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobilePortfolioOpen && (
                  <div className="mt-1 ml-3 flex flex-col gap-1 border-l border-[#e87d2a]/60 pl-3">
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('home', 'portfolio');
                        setMobilePortfolioOpen(false);
                        setMobileOpen(false);
                      }}
                      className="text-left text-[0.84rem] font-medium text-white/85 hover:text-[#e87d2a] py-1"
                    >
                      Project Summary
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('bajaj-markets');
                        setMobilePortfolioOpen(false);
                        setMobileOpen(false);
                      }}
                      className="text-left text-[0.84rem] font-medium text-white/85 hover:text-[#e87d2a] py-1"
                    >
                      Project Details
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onNavigate('home', 'about');
                  setMobileOpen(false);
                }}
                className="text-left font-medium text-white/90 hover:text-[#e87d2a] py-1"
              >
                About
              </button>
            </div>
            <div className="flex flex-col gap-2.5 pt-3 border-t border-white/15 text-xs">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/90 hover:text-[#e87d2a]"
              >
                <Linkedin className="h-4 w-4 shrink-0" /> LinkedIn
              </a>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex items-center gap-2 text-white/90 hover:text-[#e87d2a] break-all"
              >
                <Mail className="h-4 w-4 shrink-0" /> {EMAIL_ADDRESS}
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-2 text-white/90 hover:text-[#e87d2a] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0" /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        )}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-black text-white shadow-sm">
      <div className="mx-auto flex h-13 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 text-[0.82rem] font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Back to Portfolio Home"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Home</span>
          </button>

          <nav className="flex items-center gap-5 sm:gap-7 text-[0.88rem] sm:text-[0.94rem]">
            {CASE_STUDY_TABS.map((tab) => {
              const active = currentPage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onNavigate(tab.id)}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                    active
                      ? 'font-bold text-[#ff7a1a]'
                      : 'font-normal text-white/90 hover:text-[#ff7a1a]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex">
          <ContactIconActions />
        </div>
      </div>
    </header>
  );
}
