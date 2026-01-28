import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface RewardModalProps {
  open: boolean;
  onClose: () => void;
}
export function RewardModal({ open, onClose }: RewardModalProps) {
  // Auto-close after 2 seconds
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onClose();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [open, onClose]);
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={onClose} />}
      <AnimatePresence>
        {open &&
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.5,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
              y: -20
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25
            }}
            className="pointer-events-auto bg-[#0f111a] border border-blue-500/30 p-8 rounded-3xl flex flex-col items-center justify-center shadow-[0_0_50px_rgba(79,172,254,0.3)]">

              {/* Glowing Token Representation */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-40 rounded-full" />
                <div className="relative w-24 h-24 bg-gradient-to-br from-[#00F2FE] to-[#4FACFE] rounded-full flex items-center justify-center shadow-lg border-2 border-white/20">
                  <span className="text-4xl font-bold text-white drop-shadow-md">
                    ₳
                  </span>
                </div>
              </div>

              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] font-bold mb-2 text-2xl">
                Reward Claimed!
              </h2>

              <p className="text-gray-400">
                Streak updated successfully
              </p>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </>);

}