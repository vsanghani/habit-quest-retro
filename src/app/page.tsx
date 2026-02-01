'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Plus, RotateCcw } from 'lucide-react';

import { useGameState } from '@/hooks/useGameState';
import { CRTOverlay } from '@/components/CRTOverlay';
import { DigitalFamiliar } from '@/components/DigitalFamiliar';
import { StatsBar } from '@/components/StatsBar';
import { HabitCard } from '@/components/HabitCard';
import { AddHabitModal } from '@/components/AddHabitModal';

export default function HabitQuestPage() {
  const {
    gameState,
    isLoaded,
    levelUpTriggered,
    addHabit,
    removeHabit,
    checkInHabit,
    resetGame,
    isHabitCompletedToday,
  } = useGameState();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Loading state
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-[10px] neon-text animate-pulse">
            ▓▓▓ LOADING... ▓▓▓
          </div>
          <div className="text-[8px] mt-4 opacity-60">
            INITIALIZING FAMILIAR.EXE
          </div>
        </div>
      </div>
    );
  }

  const completedCount = gameState.habits.filter(h =>
    isHabitCompletedToday(h)
  ).length;
  const totalHabits = gameState.habits.length;

  return (
    <>
      <CRTOverlay />

      <main className="gameboy-container">
        {/* Header */}
        <header className="text-center mb-6">
          <h1 className="text-sm sm:text-base neon-text mb-2">
            ═══ HABITQUEST ═══
          </h1>
          <div className="text-[8px] opacity-60">
            RETRO EDITION v1.0
          </div>
        </header>

        {/* Stats Bar */}
        <StatsBar
          hp={gameState.hp}
          maxHp={gameState.maxHp}
          xp={gameState.xp}
          level={gameState.level}
        />

        {/* Digital Familiar */}
        <div className="retro-card mb-6">
          <DigitalFamiliar
            level={gameState.level}
            state={gameState.familiarState}
            levelUpTriggered={levelUpTriggered}
          />
        </div>

        {/* Daily Progress */}
        <div className="text-center mb-6">
          <div className="text-[8px] opacity-60 mb-1">TODAY&apos;S PROGRESS</div>
          <div className="text-xs neon-text-pink">
            {completedCount} / {totalHabits} HABITS
          </div>
          {totalHabits > 0 && completedCount === totalHabits && (
            <div className="text-[8px] text-[#39FF14] mt-2 animate-pulse">
              ★ ALL HABITS COMPLETE! ★
            </div>
          )}
        </div>

        {/* Habits List */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[10px]">═ ACTIVE HABITS ═</h2>
            <div className="text-[8px] opacity-60">
              {totalHabits} REGISTERED
            </div>
          </div>

          {totalHabits === 0 ? (
            <div className="retro-card text-center py-8">
              <div className="text-[10px] mb-2 opacity-60">
                NO HABITS FOUND
              </div>
              <div className="text-[8px] opacity-40">
                CREATE YOUR FIRST HABIT TO BEGIN
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {gameState.habits.map(habit => (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    isCompletedToday={isHabitCompletedToday(habit)}
                    onCheckIn={checkInHabit}
                    onRemove={removeHabit}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="retro-button retro-button-pink w-full flex items-center justify-center gap-2"
          >
            <Plus size={14} />
            NEW HABIT
          </button>

          <button
            onClick={() => setShowResetConfirm(true)}
            className="retro-button w-full flex items-center justify-center gap-2 text-[8px]"
            style={{ borderColor: '#FF0040', color: '#FF0040', boxShadow: 'none' }}
          >
            <RotateCcw size={12} />
            RESET GAME
          </button>
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 pb-8">
          <div className="text-[6px] opacity-40">
            HABITQUEST RETRO © 2026
          </div>
          <div className="text-[6px] opacity-30 mt-1">
            POWER YOUR FAMILIAR WITH CONSISTENCY
          </div>
        </footer>
      </main>

      {/* Add Habit Modal */}
      <AddHabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addHabit}
      />

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <div
            className="modal-overlay"
            onClick={() => setShowResetConfirm(false)}
          >
            <div
              className="modal-content text-center"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-[10px] text-[#FF0040] mb-4">
                ⚠ WARNING ⚠
              </h3>
              <p className="text-[8px] mb-6 opacity-80">
                THIS WILL ERASE ALL HABITS, XP, AND PROGRESS.
                <br />
                YOUR FAMILIAR WILL BE RESET TO LEVEL 1.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="retro-button flex-1 text-[8px]"
                >
                  CANCEL
                </button>
                <button
                  onClick={() => {
                    resetGame();
                    setShowResetConfirm(false);
                  }}
                  className="retro-button flex-1 text-[8px]"
                  style={{ borderColor: '#FF0040', color: '#FF0040' }}
                >
                  CONFIRM RESET
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
