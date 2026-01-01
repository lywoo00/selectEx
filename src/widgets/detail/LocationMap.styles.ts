import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    root: 'w-full rounded-lg overflow-hidden border border-gray-200', // 전체 컨테이너
    map: 'w-full h-full',
    loading: 'w-full bg-gray-100 animate-pulse flex items-center justify-center text-gray-400',
    error: 'p-4 bg-red-50 text-red-500 rounded-lg text-sm',
  },
  variants: {
    size: {
      sm: { root: 'h-[300px]' },
      md: { root: 'h-[400px]' },
      lg: { root: 'h-[600px]' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
