// Type definitions for HabitQuest Retro

export interface Habit {
  id: string;
  title: string;
  mana: number;
  lastCheckIn: string | null;
  streak: number;
}

export type FamiliarState = 'happy' | 'neutral' | 'withered';

export interface GameState {
  habits: Habit[];
  xp: number;
  level: number;
  hp: number;
  maxHp: number;
  lastVisit: string;
  familiarState: FamiliarState;
}

export const DEFAULT_GAME_STATE: GameState = {
  habits: [],
  xp: 0,
  level: 1,
  hp: 100,
  maxHp: 100,
  lastVisit: new Date().toISOString().split('T')[0],
  familiarState: 'neutral',
};

// Dialogue options for the Digital Familiar
export const FAMILIAR_DIALOGUE = {
  happy: [
    "POWER LEVEL RISING! >:D",
    "YOUR HABITS FUEL ME!",
    "EXECUTING OPTIMAL.EXE...",
    "STREAK MULTIPLIER ACTIVE!",
    "WE ARE UNSTOPPABLE!",
    "MAXIMUM OVERDRIVE!",
  ],
  neutral: [
    "SYSTEMS NOMINAL...",
    "AWAITING INPUT...",
    "READY FOR COMMANDS.",
    "STANDBY MODE ACTIVE.",
    "CHECKING HABIT STATUS...",
    "BOOT SEQUENCE COMPLETE.",
  ],
  withered: [
    "ERROR: LOW_ENERGY.SYS",
    "HELP... ME...",
    "STREAKS DROPPING...",
    "CRITICAL FAILURE IMMINENT",
    "NEED... HABITS...",
    "POWER CELLS DEPLETED...",
  ],
};
