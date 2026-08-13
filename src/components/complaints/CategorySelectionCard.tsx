import { FC } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface CategoryCardProps {
  id: string;
  icon: string;
  enLabel: string;
  teLabel: string;
  isSelected: boolean;
  lang: 'EN' | 'TE';
  onClick: () => void;
}

const CategorySelectionCard: FC<CategoryCardProps> = ({
  icon,
  enLabel,
  teLabel,
  isSelected,
  lang,
  onClick
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all text-center",
        isSelected 
          ? "border-brand-primary bg-brand-primary/5 shadow-md" 
          : "border-brand-border bg-white hover:border-brand-primary/30 hover:bg-brand-background shadow-sm"
      )}
    >
      <div className={cn(
        "text-4xl transition-transform",
        isSelected && "scale-110"
      )}>
        {icon}
      </div>
      
      <div className="flex flex-col gap-1">
        <span className={cn(
          "font-semibold",
          isSelected ? "text-brand-primary" : "text-brand-text"
        )}>
          {lang === 'EN' ? enLabel : teLabel}
        </span>
        <span className="text-xs text-brand-text-secondary opacity-70">
          {lang === 'EN' ? teLabel : enLabel}
        </span>
      </div>

      {isSelected && (
        <motion.div
          layoutId="selected-indicator"
          className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-lg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
};

export default CategorySelectionCard;
