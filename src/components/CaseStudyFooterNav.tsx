import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDY_TABS, type PageRoute } from './Navbar';

interface CaseStudyFooterNavProps {
  currentId: Exclude<PageRoute, 'home'>;
  onNavigate: (page: PageRoute) => void;
}

export function CaseStudyFooterNav({ currentId, onNavigate }: CaseStudyFooterNavProps) {
  const idx = CASE_STUDY_TABS.findIndex((t) => t.id === currentId);
  const prev = idx > 0 ? CASE_STUDY_TABS[idx - 1] : null;
  const next = idx < CASE_STUDY_TABS.length - 1 ? CASE_STUDY_TABS[idx + 1] : null;

  return (
    <div className="border-t border-[#191100]/12 mt-12 pt-6 pb-12">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate(prev ? prev.id : 'home')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#27326d] hover:text-[#e87d2a] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span>{prev ? `Previous: ${prev.label}` : 'Back to Home Portfolio'}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(next ? next.id : 'home')}
          className="inline-flex items-center justify-end gap-2 text-sm font-semibold text-[#27326d] hover:text-[#e87d2a] transition-colors cursor-pointer"
        >
          <span>{next ? `Next: ${next.label}` : 'Back to Home Portfolio'}</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>
      </div>
    </div>
  );
}
