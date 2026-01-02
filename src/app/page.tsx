import Text from '@/shared/ui/Text';
import { BookingCard } from '@/widgets/list/BookingCard';
import { Reservation } from '@/widgets/list/BookingCard.types';

export const mockBookingData: {
  cursorId: number;
  reservations: Reservation[];
  totalCount: number;
}[] = [
  {
    cursorId: 3,
    reservations: [
      {
        id: 101,
        teamId: 'winter-safety-01',
        userId: 550,
        activity: {
          bannerImageUrl: '/thumbnail.png',
          title: '우리집 보일러 가스비 절약 컨설팅 & 배관 점검',
          id: 10,
        },
        scheduleId: 2001,
        status: 'pending',
        reviewSubmitted: false,
        totalPrice: 50000,
        headCount: 1,
        date: '2026-01-15',
        startTime: '14:00',
        endTime: '16:00',
        createdAt: '2026-01-02T08:17:29.506Z',
        updatedAt: '2026-01-02T08:17:29.506Z',
      },
      {
        id: 102,
        teamId: 'energy-save-05',
        userId: 550,
        activity: {
          bannerImageUrl: '/thumbnail.png',
          title: '단열 뽁뽁이 & 암막 커튼 방문 설치 서비스',
          id: 22,
        },
        scheduleId: 2005,
        status: 'confirmed',
        reviewSubmitted: false,
        totalPrice: 85000,
        headCount: 1,
        date: '2026-01-10',
        startTime: '10:00',
        endTime: '11:30',
        createdAt: '2026-01-01T10:00:00.000Z',
        updatedAt: '2026-01-01T11:00:00.000Z',
      },
      {
        id: 103,
        teamId: 'clean-home-02',
        userId: 550,
        activity: {
          bannerImageUrl: '/thumbnail.png',
          title: '[특가] 보일러 배관 이물질 제거 및 세척',
          id: 15,
        },
        scheduleId: 2010,
        status: 'canceled',
        reviewSubmitted: false,
        totalPrice: 120000,
        headCount: 1,
        date: '2026-01-05',
        startTime: '13:00',
        endTime: '15:00',
        createdAt: '2025-12-30T15:20:00.000Z',
        updatedAt: '2025-12-31T09:00:00.000Z',
      },
      {
        id: 104,
        teamId: 'clean-home-02',
        userId: 550,
        activity: {
          bannerImageUrl: '/thumbnail.png',
          title: '[특가] 보일러 배관 이물질 제거 및 세척',
          id: 15,
        },
        scheduleId: 2010,
        status: 'completed',
        reviewSubmitted: false,
        totalPrice: 120000,
        headCount: 1,
        date: '2026-01-05',
        startTime: '13:00',
        endTime: '15:00',
        createdAt: '2025-12-30T15:20:00.000Z',
        updatedAt: '2025-12-31T09:00:00.000Z',
      },
      {
        id: 105,
        teamId: 'clean-home-02',
        userId: 550,
        activity: {
          bannerImageUrl: '/thumbnail.png',
          title: '[특가] 보일러 배관 이물질 제거 및 세척',
          id: 15,
        },
        scheduleId: 2010,
        status: 'declined',
        reviewSubmitted: false,
        totalPrice: 120000,
        headCount: 1,
        date: '2026-01-05',
        startTime: '13:00',
        endTime: '15:00',
        createdAt: '2025-12-30T15:20:00.000Z',
        updatedAt: '2025-12-31T09:00:00.000Z',
      },
    ],
    totalCount: 3,
  },
];
const allReservations = mockBookingData.flatMap((page) => page.reservations);

const Home = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-16 text-gray-900">
      <div className="flex w-full max-w-3xl flex-col gap-6 rounded-2xl bg-white p-10 shadow-sm">
        {allReservations.map((res) => (
          <BookingCard key={res.id} reservation={res} />
        ))}
        <div className="flex items-center justify-between gap-4">
          <div>
            <Text.B20 className="text-primary">{'<Text.B14>'}</Text.B20>
            <Text.M12 as="p" className="text-gray-600">
              {'<Text.M16>'}
            </Text.M12>
            <Text.Body16 className="text-gray-600">{'<Text.Body16>'}</Text.Body16>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full bg-primary-100 px-3 py-1 text-sm text-primary">
            Primary
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">Gray-700</span>
          <span className="rounded-full bg-red px-3 py-1 text-sm text-white">Red</span>
        </div>
        <Text.Body16 className="text-gray-700">
          임시로 우측하단에 다크테마 토글버튼 있습니다.
          <br />
          (다크모드에서 새로고침해도 플래시 없이 다크모드 그대로)
        </Text.Body16>
        <Text.M12 className="text-gray-700">메인 작업하실 때는 지우고 작업해주세요.</Text.M12>
      </div>
    </main>
  );
};

export default Home;
