'use client';
import { SelectTriggerProps } from './Select.types';
import { useSelectContext } from './SelectContext';
export const SelectTrigger = ({ className, placeholder }: SelectTriggerProps) => {
  const { value, open, triggerRef, onOpenChange, disabled } = useSelectContext();

  return (
    <button
      ref={triggerRef}
      type="button"
      disabled={disabled}
      onClick={() => onOpenChange(!open)}
      className={`relative flex h-12 w-full items-center justify-between rounded-full border border-gray-200 
        bg-white px-6 py-3 text-sm transition-all focus:border-blue-500 
        disabled:bg-gray-50 disabled:cursor-not-allowed ${className}`}
    >
      <span className={value ? 'text-gray-900' : 'text-gray-400'}>{value || placeholder}</span>

      <svg
        className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
};
