'use client';
import { SelectContentProps } from './Select.types';
import { useSelectContext } from './SelectContext';

export const SelectContent = ({ children }: SelectContentProps) => {
  const { open } = useSelectContext();
  if (!open) return null;
  return (
    <div className="absolute z-50 mt-2 w-full min-w-max overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl animate-in fade-in zoom-in-95 duration-150">
      <div className="max-h-60 overflow-y-auto p-1">{children}</div>
    </div>
  );
};
