import Image from 'next/image';

import { cn } from '@/shared/lib/cn';

import { styles } from './BookingCard.styles';
import { BookingCardProps } from './BookingCard.types';

const STATUS_TEXT = {
  pending: '예약 신청',
  confirmed: '예약 완료',
  declined: '예약 거절',
  canceled: '예약 취소',
  completed: '체험 완료',
};
export const BookingCard = ({ reservation }: BookingCardProps) => {
  const slots = styles({ status: reservation.status });

  return (
    <article className={cn(slots.root())}>
      {/* 1. 이미지 영역 */}
      <div className={slots.thumbWrapper()}>
        <Image
          src={reservation.activity.bannerImageUrl}
          alt={reservation.activity.title}
          fill
          className={cn(slots.thumb())}
        />
      </div>

      <div className={slots.content()}>
        <span className={slots.statusBadge()}>{STATUS_TEXT[reservation.status]}</span>
        <h3 className={slots.title()}>{reservation.activity.title}</h3>
        <p className={slots.date()}>
          {reservation.date} · {reservation.startTime} - {reservation.endTime} ·{' '}
          {reservation.headCount}명
        </p>
        <strong className={slots.info()}>₩ {reservation.totalPrice.toLocaleString()}</strong>
        <div className={slots.actions()}>
          {(reservation.status === 'pending' || reservation.status === 'confirmed') && (
            <>
              <button type="button" className={slots.btn()}>
                예약 변경
              </button>
              <button type="button" className={slots.btn({ btnVariant: 'cancel' })}>
                예약 취소
              </button>
            </>
          )}

          {(reservation.status === 'canceled' || reservation.status === 'declined') && (
            <button type="button" className={slots.btn()}>
              다시 예약하기
            </button>
          )}

          {reservation.status === 'completed' && (
            <button type="button" className={slots.btn({ btnVariant: 'completed' })}>
              후기 작성하기
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
