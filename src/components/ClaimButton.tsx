import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
interface ClaimButtonProps {
  onClaim: () => void;
  disabled?: boolean;
}
export function ClaimButton({ onClaim, disabled }: ClaimButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const handleClick = () => {
    if (disabled || isAnimating) return;
    setIsAnimating(true);
    // Trigger confetti with a slight delay to match animation pop
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: {
          y: 0.6
        },
        colors: ['#00F2FE', '#4FACFE', '#FFA500', '#ffffff']
      });
      onClaim();
      setIsAnimating(false);
    }, 300);
  };
  return (
    <motion.button
      whileTap={
      !disabled ?
      {
        scale: 0.92
      } :
      undefined
      }
      whileHover={
      !disabled ?
      {
        scale: 1.04
      } :
      undefined
      }
      transition={{
        type: 'spring',
        stiffness: 400
      }}
      onClick={handleClick}
      disabled={disabled}
      className={`
        relative px-8 py-4 rounded-xl font-bold text-lg w-full sm:w-auto
        transition-all duration-300
        ${disabled ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5' : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-[0_0_20px_rgba(79,172,254,0.4)] hover:shadow-[0_0_30px_rgba(79,172,254,0.6)]'}
      `}
      aria-label={disabled ? 'Reward already claimed' : 'Claim daily reward'}>

      {disabled ? 'Come Back Tomorrow' : 'Claim Reward'}
    </motion.button>);

}