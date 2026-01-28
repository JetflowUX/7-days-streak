import { useState } from 'react';

export type DayStatus = 'completed' | 'active' | 'locked';

export interface StreakData {
  currentStreak: number;
  completedDays: number[];
  currentDay: number;
  claimedToday: boolean;
  handleClaim: () => void;
}

export function useStreakData(): StreakData {
  // Mock initial state
  const [claimedToday, setClaimedToday] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(4);

  // In a real app, this would come from a backend
  // 0-based index for days (0 = Day 1, 6 = Day 7)
  const completedDays = [0, 1, 2, 3];
  const currentDay = 4;

  const handleClaim = () => {
    if (!claimedToday) {
      setClaimedToday(true);
      setCurrentStreak((prev) => prev + 1);
    }
  };

  return {
    currentStreak,
    completedDays: claimedToday ?
    [...completedDays, currentDay] :
    completedDays,
    currentDay,
    claimedToday,
    handleClaim
  };
}