'use client';

import { useState, useEffect, useCallback } from 'react';
import { GameState, Habit, DEFAULT_GAME_STATE, FamiliarState } from '@/types';

const STORAGE_KEY = 'habitquest-retro-state';
const XP_PER_LEVEL = 100;
const HP_DAMAGE_PER_MISSED_DAY = 15;

function getToday(): string {
    return new Date().toISOString().split('T')[0];
}

function getDaysDifference(date1: string, date2: string): number {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

function calculateFamiliarState(hp: number, maxHp: number, habits: Habit[]): FamiliarState {
    const hpPercent = (hp / maxHp) * 100;
    const hasGoodStreaks = habits.some(h => h.streak >= 3);

    if (hpPercent <= 30 || habits.every(h => h.streak === 0)) {
        return 'withered';
    } else if (hpPercent >= 70 && hasGoodStreaks) {
        return 'happy';
    }
    return 'neutral';
}

export function useGameState() {
    const [gameState, setGameState] = useState<GameState>(DEFAULT_GAME_STATE);
    const [isLoaded, setIsLoaded] = useState(false);
    const [levelUpTriggered, setLevelUpTriggered] = useState(false);

    // Load state from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed: GameState = JSON.parse(stored);
                const today = getToday();
                const daysMissed = getDaysDifference(parsed.lastVisit, today);

                // Apply damage for missed days
                let newHp = parsed.hp;
                let updatedHabits = parsed.habits;

                if (daysMissed > 0) {
                    // Calculate damage
                    const damage = daysMissed * HP_DAMAGE_PER_MISSED_DAY;
                    newHp = Math.max(0, parsed.hp - damage);

                    // Reset streaks for habits not checked in today
                    updatedHabits = parsed.habits.map(habit => {
                        if (habit.lastCheckIn !== today) {
                            const daysSinceCheckIn = habit.lastCheckIn
                                ? getDaysDifference(habit.lastCheckIn, today)
                                : daysMissed;

                            // Reset streak if more than 1 day passed
                            if (daysSinceCheckIn > 1) {
                                return { ...habit, streak: 0 };
                            }
                        }
                        return habit;
                    });
                }

                const familiarState = calculateFamiliarState(newHp, parsed.maxHp, updatedHabits);

                setGameState({
                    ...parsed,
                    hp: newHp,
                    habits: updatedHabits,
                    lastVisit: today,
                    familiarState,
                });
            } catch (e) {
                console.error('Failed to parse saved state:', e);
                setGameState({ ...DEFAULT_GAME_STATE, lastVisit: getToday() });
            }
        } else {
            setGameState({ ...DEFAULT_GAME_STATE, lastVisit: getToday() });
        }
        setIsLoaded(true);
    }, []);

    // Save state to localStorage on changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
        }
    }, [gameState, isLoaded]);

    // Add a new habit
    const addHabit = useCallback((title: string, mana: number) => {
        const newHabit: Habit = {
            id: `habit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title,
            mana,
            lastCheckIn: null,
            streak: 0,
        };

        setGameState(prev => ({
            ...prev,
            habits: [...prev.habits, newHabit],
        }));
    }, []);

    // Remove a habit
    const removeHabit = useCallback((id: string) => {
        setGameState(prev => ({
            ...prev,
            habits: prev.habits.filter(h => h.id !== id),
        }));
    }, []);

    // Check in a habit
    const checkInHabit = useCallback((id: string) => {
        const today = getToday();

        setGameState(prev => {
            const habit = prev.habits.find(h => h.id === id);
            if (!habit || habit.lastCheckIn === today) {
                return prev;
            }

            // Calculate new XP and level
            const xpGained = habit.mana * 10;
            const newXp = prev.xp + xpGained;
            const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
            const didLevelUp = newLevel > prev.level;

            if (didLevelUp) {
                setLevelUpTriggered(true);
                setTimeout(() => setLevelUpTriggered(false), 600);
            }

            // Update habit
            const updatedHabits = prev.habits.map(h => {
                if (h.id === id) {
                    // Check if streak should continue (checked in yesterday or first time)
                    const wasYesterday = h.lastCheckIn &&
                        getDaysDifference(h.lastCheckIn, today) === 1;
                    const newStreak = wasYesterday || h.lastCheckIn === null
                        ? h.streak + 1
                        : 1;

                    return {
                        ...h,
                        lastCheckIn: today,
                        streak: newStreak,
                    };
                }
                return h;
            });

            // Restore some HP for completing habits
            const hpRestored = Math.min(5, prev.maxHp - prev.hp);
            const newHp = prev.hp + hpRestored;

            const familiarState = calculateFamiliarState(newHp, prev.maxHp, updatedHabits);

            return {
                ...prev,
                habits: updatedHabits,
                xp: newXp,
                level: newLevel,
                hp: newHp,
                familiarState,
            };
        });
    }, []);

    // Reset all data
    const resetGame = useCallback(() => {
        setGameState({ ...DEFAULT_GAME_STATE, lastVisit: getToday() });
    }, []);

    // Check if a habit was completed today
    const isHabitCompletedToday = useCallback((habit: Habit): boolean => {
        return habit.lastCheckIn === getToday();
    }, []);

    return {
        gameState,
        isLoaded,
        levelUpTriggered,
        addHabit,
        removeHabit,
        checkInHabit,
        resetGame,
        isHabitCompletedToday,
    };
}
