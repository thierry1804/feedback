import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  maxLength?: number;
  showCounter?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, maxLength, showCounter, className, value, ...props }, ref) => {
    const currentLength = typeof value === 'string' ? value.length : 0;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          maxLength={maxLength}
          className={cn(
            'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100',
            'border-neutral-300 dark:border-neutral-600 resize-none',
            error && 'border-danger-500 focus:ring-danger-500',
            className
          )}
          value={value}
          {...props}
        />
        <div className="flex justify-between items-center mt-1">
          {error && (
            <p className="text-sm text-danger-600 dark:text-danger-400">{error}</p>
          )}
          {showCounter && maxLength && (
            <p className={cn(
              'text-sm ml-auto',
              currentLength >= maxLength ? 'text-danger-600 dark:text-danger-400' : 'text-neutral-500 dark:text-neutral-400'
            )}>
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

