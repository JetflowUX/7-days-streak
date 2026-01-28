import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
interface ProgressRingProps {
  progress: number; // 0 to 7
}
export function ProgressRing({ progress }: ProgressRingProps) {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - progress / 7 * circumference;
  return (
    <div className="relative w-14 h-14">
      <svg
        className="rotate-[-90deg]"
        width="56"
        height="56"
        viewBox="0 0 56 56">

        {/* Background Circle */}
        <circle
          cx="28"
          cy="28"
          r={radius}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="4"
          fill="none" />


        {/* Progress Gradient Definition */}
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00F2FE" />
            <stop offset="100%" stopColor="#4FACFE" />
          </linearGradient>
        </defs>

        {/* Progress Circle */}
        <motion.circle
          cx="28"
          cy="28"
          r={radius}
          stroke="url(#grad)"
          strokeWidth="4"
          fill="none"
          strokeDasharray={circumference}
          animate={{
            strokeDashoffset: offset
          }}
          transition={{
            duration: 0.7,
            ease: 'easeOut'
          }}
          className="drop-shadow-[0_0_6px_#4FACFE]"
          strokeLinecap="round" />

      </svg>

      {/* Center Flame Icon */}
      <motion.div
        whileHover={{
          scale: 1.1
        }}
        className="absolute inset-0 flex items-center justify-center">

        <Flame className="text-orange-500 fill-orange-500" size={20} />
      </motion.div>
    </div>);

}