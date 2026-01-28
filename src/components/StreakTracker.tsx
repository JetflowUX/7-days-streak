import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { ProgressRing } from './ProgressRing';
import { StreakDay } from './StreakDay';
import { ClaimButton } from './ClaimButton';
import { RewardModal } from './RewardModal';
import { useStreakData } from '../hooks/useStreakData';
export function StreakTracker() {
  const {
    currentStreak,
    completedDays,
    currentDay,
    claimedToday,
    handleClaim
  } = useStreakData();
  const [showModal, setShowModal] = useState(false);
  const handleClaimClick = () => {
    handleClaim();
    setShowModal(true);
  };
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="relative bg-[#0f111a] p-8 rounded-3xl border border-white/5">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              7 Day Streak
            </h1>
            <p className="text-gray-400">
              Claim daily to boost your ADA rewards.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-orange-500/20 px-4 py-2 rounded-full border border-orange-500/50">
            <ProgressRing progress={currentStreak} />
            <span className="text-orange-500 font-bold text-xl">
              {currentStreak}
            </span>
          </div>
        </div>

        {/* Calendar Grid with Glassmorphism */}
        <div className="relative backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="grid grid-cols-3 sm:grid-cols-7 gap-4">
            {days.map((day, index) => {
              let status: 'completed' | 'active' | 'locked' = 'locked';
              if (completedDays.includes(index)) status = 'completed';
              else if (index === currentDay) status = 'active';

              return (
                <StreakDay
                  key={day}
                  dayLabel={day}
                  status={status}
                />
              );
            })}
          </div>
        </div>

        {/* Claim Button */}
        <div className="mt-8 flex justify-center">
          <ClaimButton onClaim={handleClaimClick} disabled={claimedToday} />
        </div>
      </div>

      {/* Reward Modal */}
      <RewardModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}