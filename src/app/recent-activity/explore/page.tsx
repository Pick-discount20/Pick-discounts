import type { Metadata } from 'next';
import { ExploreAllActivityView } from '@/components/activity/ExploreAllActivityView';

export const metadata: Metadata = {
  title: 'Explore All Activity | Pick Discount',
  description: 'Explore more recent photos and honest reviews from local businesses on Pick Discount.',
};

export default function ExploreAllActivityPage() {
  return (
    <main className="flex-1 bg-[#f8f9fb]">
      <ExploreAllActivityView />
    </main>
  );
}
