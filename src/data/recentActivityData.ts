import { ACTIVITY_CARDS_DATA, ActivityCardItem } from '@/data/quickDiscountData';

export type { ActivityCardItem };

export type ActivityReactionKey = 'helpful' | 'thanks' | 'love' | 'wow';

export const RECENT_ACTIVITY_HEADING = 'Recent Activity';
export const RECENT_ACTIVITY_CAPTION =
  'Fresh photos and honest reviews from local businesses.';

export const RECENT_ACTIVITY_ROUTE = '/recent-activity';
export const EXPLORE_ACTIVITY_ROUTE = '/recent-activity/explore';

/**
 * Number of featured activity cards displayed on the Recent Activity page
 * (Card 1: Photo activity, Card 2: Review activity, Card 3: Photo activity).
 */
export const FEATURED_ACTIVITY_COUNT = 3;

export const ALL_RECENT_ACTIVITIES: ActivityCardItem[] = ACTIVITY_CARDS_DATA;

/**
 * Exactly three featured cards for the Recent Activity row.
 */
export const FEATURED_RECENT_ACTIVITIES: ActivityCardItem[] =
  ACTIVITY_CARDS_DATA.slice(0, FEATURED_ACTIVITY_COUNT);

/**
 * Remaining available recent activities for the Explore All Activity page.
 */
export const REMAINING_RECENT_ACTIVITIES: ActivityCardItem[] =
  ACTIVITY_CARDS_DATA.slice(FEATURED_ACTIVITY_COUNT);

/**
 * Validates that a business URL is a real internal route or http(s) URL,
 * rejecting empty strings or placeholder `#` anchor hashes.
 */
export function isValidBusinessUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed.startsWith('#')) {
    return false;
  }
  return (
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  );
}
