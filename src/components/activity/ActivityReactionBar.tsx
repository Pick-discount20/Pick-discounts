'use client';

import React from 'react';
import { Lightbulb, Award, Heart, Smile } from 'lucide-react';
import { ActivityReactionKey } from '@/data/recentActivityData';

interface ActivityReactionBarProps {
  businessName: string;
  selectedReaction: ActivityReactionKey | null;
  onToggleReaction: (reaction: ActivityReactionKey) => void;
}

const REACTION_ITEMS: {
  key: ActivityReactionKey;
  label: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>;
}[] = [
  { key: 'helpful', label: 'Helpful', Icon: Lightbulb },
  { key: 'thanks', label: 'Appreciated', Icon: Award },
  { key: 'love', label: 'Love this', Icon: Heart },
  { key: 'wow', label: 'Impressive', Icon: Smile },
];

export const ActivityReactionBar: React.FC<ActivityReactionBarProps> = ({
  businessName,
  selectedReaction,
  onToggleReaction,
}) => {
  return (
    <div
      className="pt-3 mt-auto border-t border-[#f0f2f5] flex items-center gap-2"
      role="group"
      aria-label={`Reactions for ${businessName}`}
    >
      {REACTION_ITEMS.map(({ key, label, Icon }) => {
        const isActive = selectedReaction === key;
        const count = isActive ? 1 : 0;

        return (
          <button
            key={key}
            type="button"
            onClick={() => onToggleReaction(key)}
            aria-label={`${label} (${count})`}
            aria-pressed={isActive}
            data-reaction-type={key}
            data-reaction-count={count}
            className={`inline-flex items-center justify-center gap-1.5 h-[32px] min-w-[54px] px-2.5 rounded-full border text-[12px] font-medium transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] focus-visible:ring-offset-1 ${
              isActive
                ? 'border-[#1E5631]/40 bg-[#1E5631]/10 text-[#1E5631]'
                : 'border-[#e6e8ec] bg-[#fafbfc] text-[#5c6470] hover:border-[#cfd5df] hover:bg-[#f2f4f7] hover:text-[#1f2937]'
            }`}
          >
            <Icon
              className="w-[14px] h-[14px] shrink-0"
              strokeWidth={1.8}
              aria-hidden={true}
            />
            <span className="tabular-nums leading-none">{count}</span>
          </button>
        );
      })}
    </div>
  );
};
