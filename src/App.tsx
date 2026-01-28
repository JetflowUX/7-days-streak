import React from 'react';
import { StreakTracker } from './components/StreakTracker';
export function App() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#050505] p-4">
      <div className="w-full max-w-5xl">
        <StreakTracker />
      </div>
    </main>);

}