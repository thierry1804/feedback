import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, description, className, ...props }, ref) => {
    return (
      <label className={cn('flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors', className)}>
        <input
          ref={ref}
          type="radio"
          className="mt-1 h-4 w-4 text-primary-500 focus:ring-primary-500"
          {...props}
        />
        <div className="flex-1">
          <div className="font-medium text-neutral-900 dark:text-neutral-100">{label}</div>
          {description && (
            <div className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{description}</div>
          )}
        </div>
      </label>
    );
  }
);

Radio.displayName = 'Radio';

