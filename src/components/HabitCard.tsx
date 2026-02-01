'use client';

import { motion } from 'framer-motion';
import { Habit } from '@/types';
import { Trash2, Zap, Flame } from 'lucide-react';

interface HabitCardProps {
    habit: Habit;
    isCompletedToday: boolean;
    onCheckIn: (id: string) => void;
    onRemove: (id: string) => void;
}

export function HabitCard({ habit, isCompletedToday, onCheckIn, onRemove }: HabitCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            whileTap={{ scale: 0.98 }}
            className={`
        retro-card relative overflow-hidden
        ${isCompletedToday ? 'opacity-60' : ''}
      `}
        >
            {/* Completed overlay */}
            {isCompletedToday && (
                <div className="absolute inset-0 bg-[#39FF14]/5 flex items-center justify-center z-10">
                    <div className="text-[#39FF14] text-[10px] neon-text transform rotate-[-5deg]">
                        ✓ COMPLETE
                    </div>
                </div>
            )}

            <div className="flex items-center justify-between gap-4">
                {/* Habit Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                        {habit.streak > 0 && (
                            <span className="flex items-center gap-1 text-[#FF6B00] text-[8px]">
                                <Flame size={12} />
                                {habit.streak}
                            </span>
                        )}
                        <h3 className="text-[10px] sm:text-xs truncate">{habit.title}</h3>
                    </div>

                    <div className="flex items-center gap-2 text-[8px] text-[#FF00FF]">
                        <Zap size={10} />
                        <span>+{habit.mana * 10} XP</span>
                        <span className="opacity-50">|</span>
                        <span>+{habit.mana} MANA</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onCheckIn(habit.id)}
                        disabled={isCompletedToday}
                        className="retro-button text-[8px] px-3 py-2"
                    >
                        {isCompletedToday ? '✓' : 'CHECK IN'}
                    </motion.button>

                    <button
                        onClick={() => onRemove(habit.id)}
                        className="p-2 text-[#FF0040] hover:bg-[#FF0040]/10 transition-colors"
                        aria-label="Remove habit"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            {/* XP Animation on check-in */}
            {isCompletedToday && (
                <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 0, y: -30 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="absolute top-2 right-2 text-[#FF00FF] text-xs neon-text-pink"
                >
                    +{habit.mana * 10} XP!
                </motion.div>
            )}
        </motion.div>
    );
}
