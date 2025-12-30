'use client';
import { SelectItemProps } from './Select.types';
import { useSelectContext } from './SelectContext';
export const SelectItem = ({ value }: SelectItemProps) => {
  const { onValueChange, value: selectedValue } = useSelectContext();
  const isSelected = selectedValue === value;
  return (
    <div
      role="option"
      aria-selected={isSelected}
      onClick={() => onValueChange(value)}
      className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm transition-colors ${
        isSelected ? 'bg-blue-50 text-blue-600 font-semibold' : 'hover:bg-gray-50 text-gray-700'
      }`}
    >
      {value}
    </div>
  );
};
