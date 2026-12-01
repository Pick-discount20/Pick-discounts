/**
 * Scoped client-side reaction store for the Welcome Page.
 * Tracks at most ONE active reaction per review card and per-photo likes
 * in localStorage (client-scoped temporary persistence; no backend DB yet).
 */

export type ReviewReactionType = 'helpful' | 'thanks' | 'love' | 'wow';

const STORAGE_KEY = 'bd_welcome_reactions_v1';

interface ReactionStoreState {
  /** cardId -> active single reaction (or null) */
  cardReactions: Record<string, ReviewReactionType | null>;
  /** `${cardId}:${photoIndex}` -> boolean */
  photoLikes: Record<string, boolean>;
}

const EMPTY_STATE: ReactionStoreState = {
  cardReactions: {},
  photoLikes: {},
};

let memoryState: ReactionStoreState = EMPTY_STATE;
let hydrated = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function hydrateFromStorage() {
  if (hydrated || typeof window === 'undefined') return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ReactionStoreState>;
      memoryState = {
        cardReactions: parsed.cardReactions && typeof parsed.cardReactions === 'object'
          ? parsed.cardReactions
          : {},
        photoLikes: parsed.photoLikes && typeof parsed.photoLikes === 'object'
          ? parsed.photoLikes
          : {},
      };
    }
  } catch {
    memoryState = EMPTY_STATE;
  }
}

function persistToStorage() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function subscribeReactionStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getReactionSnapshot(): ReactionStoreState {
  hydrateFromStorage();
  return memoryState;
}

export function getReactionServerSnapshot(): ReactionStoreState {
  return EMPTY_STATE;
}

/**
 * Toggle or switch the single allowed reaction for a given card.
 * - Clicking an unselected reaction activates it (and deactivates any previous one).
 * - Clicking the already-selected reaction toggles it off.
 */
export function toggleCardReaction(cardId: string, reaction: ReviewReactionType) {
  hydrateFromStorage();
  const current = memoryState.cardReactions[cardId] ?? null;
  const next: ReviewReactionType | null = current === reaction ? null : reaction;

  memoryState = {
    ...memoryState,
    cardReactions: {
      ...memoryState.cardReactions,
      [cardId]: next,
    },
  };
  persistToStorage();
  notify();
}

/**
 * Toggle like on an individual photo tile (0 <-> 1).
 */
export function togglePhotoLike(cardId: string, photoIndex: number) {
  hydrateFromStorage();
  const key = `${cardId}:${photoIndex}`;
  const current = !!memoryState.photoLikes[key];

  memoryState = {
    ...memoryState,
    photoLikes: {
      ...memoryState.photoLikes,
      [key]: !current,
    },
  };
  persistToStorage();
  notify();
}
