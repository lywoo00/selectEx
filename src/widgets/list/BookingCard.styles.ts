import { tv } from 'tailwind-variants';

export const styles = tv({
  slots: {
    root: 'group flex flex-col md:flex-row gap-0 bg-white rounded-3xl overflow-hidden shadow-[0_4px_24px_0_rgba(156,180,202,0.2)] transition-all hover:border-primary/20',
    thumbWrapper: 'relative shrink-0 w-full h-[220px] md:w-[204px] md:h-[204px] md:order-2',
    thumb: 'object-cover transition-transform duration-500 group-hover:scale-105',
    content: 'flex flex-col flex-1 p-5 justify-between gap-3 md:gap-2',
    statusBadge: 'w-fit px-2.5 py-1 rounded-lg text-xs md:text-sm font-bold',
    title: 'text-lg md:text-xl font-bold text-gray-900 line-clamp-1',
    date: 'text-gray-600 text-xs md:text-sm font-medium',
    info: 'text-lg md:text-xl font-bold text-gray-900',
    actions: 'flex items-center gap-2 mt-2 md:mt-0',
    btn: 'flex-1 md:min-w-[100px] px-4 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95',
  },
  variants: {
    status: {
      pending: { statusBadge: 'bg-blue-50 text-blue-600' },
      confirmed: { statusBadge: 'bg-orange-50 text-orange-600' },
      declined: { statusBadge: 'bg-red-50 text-red-600' },
      canceled: { statusBadge: 'bg-gray-100 text-gray-500' },
      completed: { statusBadge: 'bg-green-50 text-green-600' },
    },
    btnVariant: {
      outline: { btn: 'bg-white border border-gray-300 text-gray-800 hover:bg-gray-50' },
      cancel: { btn: 'bg-gray-100 text-gray-500 hover:bg-gray-200' },
      completed: { btn: 'bg-primary text-white hover:bg-primary/90' },
    },
  },
  defaultVariants: {
    status: 'pending',
    btnVariant: 'outline',
  },
});
