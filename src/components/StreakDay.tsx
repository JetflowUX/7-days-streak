import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock } from 'lucide-react';
export type DayStatus = 'completed' | 'active' | 'locked';
interface StreakDayProps {
  dayLabel: string;
  status: DayStatus;
}
const dayVariants = {
  idle: {
    y: 0
  },
  hover: {
    y: -6,
    scale: 1.05
  }
};
export function StreakDay({ dayLabel, status }: StreakDayProps) {
  const isCompleted = status === 'completed';
  const isActive = status === 'active';
  const isLocked = status === 'locked';
  // Dynamic classes based on status
  const containerClasses = `
    relative flex flex-col items-center justify-center p-4 rounded-2xl backdrop-blur-md transition-colors duration-300
    ${isActive ? 'bg-blue-500/10 border border-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.3)]' : 'bg-white/5 border border-white/10'}
    ${isLocked ? 'grayscale opacity-70' : ''}
  `;
  return (
    <motion.div
      variants={dayVariants}
      initial="idle"
      whileHover={!isLocked ? 'hover' : 'idle'}
      transition={{
        type: 'spring',
        stiffness: 300
      }}
      className={containerClasses}
      role="article"
      aria-label={`${dayLabel} - ${status}`}>

      <span className="text-xs font-bold text-gray-400 mb-2">
        {dayLabel}
      </span>

      <div className="relative flex items-center justify-center w-8 h-8">
        {isCompleted && <CheckCircle2 className="text-green-400 w-6 h-6" />}

        {isActive &&
        <div className="relative w-6 h-6">
            <div className="absolute inset-0 rounded-full border-2 border-blue-400 border-dashed animate-spin-slow" />
            <div className="absolute inset-0 rounded-full bg-blue-400/20 animate-pulse" />
          </div>
        }

        {isLocked && <Lock className="text-white/20 w-5 h-5" />}
      </div>
    </motion.div>);

}