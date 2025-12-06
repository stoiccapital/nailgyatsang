import { type InputHTMLAttributes } from 'react';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label?: string;
  className?: string;
  inputClassName?: string;
}

export default function Input({ label, className = '', inputClassName = '', ...props }: InputProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-heading font-body">
          {label}
        </label>
      )}
      <input
        className={`px-4 py-3 bg-bg border border-surface rounded-md text-text font-body placeholder:text-text placeholder:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${inputClassName}`}
        {...props}
      />
    </div>
  );
}

