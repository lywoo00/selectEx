'use client';
import { useState, useRef } from 'react';

import { SelectRootProps } from './Select.types';
import { SelectContext } from './SelectContext';

export const Select = ({
  children,
  value: controlledValue,
  defaultValue = '',
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
}: SelectRootProps) => {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isControlled = controlledValue !== undefined;
  const isOpenControlled = controlledOpen !== undefined;

  const value = isControlled ? controlledValue : uncontrolledValue;
  const open = isOpenControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = (newOpen: boolean) => {
    if (disabled) return;
    if (!isOpenControlled) setUncontrolledOpen(newOpen);
    onOpenChange?.(newOpen);
  };

  const handleValueChange = (newValue: string) => {
    if (!isControlled) setUncontrolledValue(newValue);
    onValueChange?.(newValue);
  };

  return (
    <SelectContext.Provider
      value={{
        value,
        open,
        disabled,
        onValueChange: handleValueChange,
        onOpenChange: handleOpenChange,
        triggerRef,
      }}
    >
      {children}
    </SelectContext.Provider>
  );
};
