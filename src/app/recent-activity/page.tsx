import type { Metadata } from 'next';
import { RecentActivitySection } from '@/components/activity/RecentActivitySection';

export const metadata: Metadata = {
  title: 'Recent Activity | Pick Discount',
  description: 'Fresh photos and honest reviews from local businesses on Pick Discount.',
};

export default function RecentActivityPage() {
  return (
    <main className="flex-1 bg-[#f8f9fb]">
      <RecentActivitySection variant="page" />
    </main>
  );
}
