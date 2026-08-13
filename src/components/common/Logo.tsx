import { FC } from 'react';
import { cn } from '../../utils/cn';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  monochrome?: boolean;
}

const Logo: FC<LogoProps> = ({ className, iconOnly = false, monochrome = false }) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Icon Mark */}
      <div className={cn(
        "relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden shrink-0",
        monochrome ? "bg-white/20 text-white" : "bg-brand-primary text-white shadow-md"
      )}>
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
        >
          <path 
            d="M8 32 L16 16 L24 16 L32 32" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <path 
            d="M12 24 L28 24" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
          />
          <path 
            d="M20 8 L20 12" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
          />
        </svg>
      </div>

      {/* Text Mark */}
      {!iconOnly && (
        <div className={cn(
          "flex flex-col",
          monochrome ? "text-white" : "text-brand-text"
        )}>
          <span className="text-xl font-bold leading-tight tracking-tight">CivicSetu</span>
          <span className={cn(
            "text-[10px] font-medium tracking-wide uppercase opacity-80",
            monochrome ? "text-white/80" : "text-brand-text-secondary"
          )}>
            Tadepalligudem
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
