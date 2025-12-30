'use client';
import { useState, useRef, useEffect } from 'react';

import { cn } from '@/shared/lib/cn';

import { styles } from './Select.styles';
import { SelectRootProps } from './Select.types';
import { SelectContext } from './SelectContext';

const Select = ({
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
  const slots = styles();

  // 제어컴포넌트 확인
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
    handleOpenChange(false);
  };

  /* 외부 클릭시 닫힘 함수 */
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        handleOpenChange(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [open, handleOpenChange]);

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
      <div className={cn(slots.base())}>{children}</div>
    </SelectContext.Provider>
  );
};

export default Select;
