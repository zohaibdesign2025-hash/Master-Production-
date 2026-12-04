import { ChevronRight } from 'lucide-react';
import type { DesignOption } from './MobileHeader';

interface SectionHeaderProps {
  title: string;
  variant?: DesignOption;
  onViewMore?: () => void;
}

export function SectionHeader({ title, variant = 'option2', onViewMore }: SectionHeaderProps) {
  const isOpt2 = variant === 'option2';
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  return (
    <div className="flex items-baseline justify-between gap-3 mb-3.5">
      <h2
        className={
          isOpt2
            ? 'text-[20px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-tight'
            : isOpt4 || isOpt3
            ? 'text-[19px] font-semibold tracking-[-0.02em] text-[#0D0E12] leading-tight'
            : 'font-editorial italic font-medium text-[24px] tracking-[-0.015em] text-[#0D0E12] leading-tight'
        }
      >
        {title}
      </h2>
      <button
        type="button"
        onClick={onViewMore}
        className={`group flex items-center gap-0.5 min-h-[32px] text-[13px] shrink-0 whitespace-nowrap transition-colors ${
          isOpt4
            ? 'font-normal text-[#8E8E93] hover:text-[#0D0E12]'
            : 'font-medium text-[#6B7280] hover:text-[#DC1E2D]'
        }`}
      >
        <span>View More</span>
        {!isOpt4 && (
          <ChevronRight
            className="w-3.5 h-3.5 text-[#DC1E2D] transition-transform duration-150 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        )}
      </button>
    </div>
  );
}
