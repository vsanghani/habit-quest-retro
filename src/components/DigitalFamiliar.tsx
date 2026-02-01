'use client';

import { FamiliarState, FAMILIAR_DIALOGUE } from '@/types';
import { useEffect, useState } from 'react';

interface DigitalFamiliarProps {
    level: number;
    state: FamiliarState;
    levelUpTriggered: boolean;
}

// ASCII Art for different evolution stages and states
const ASCII_ART = {
    // Base form (Level 1-4)
    base: {
        happy: `
    ╔═══════╗
    ║ ◕ ‿ ◕ ║
    ║  \\▼/  ║
    ╚═══════╝
    `,
        neutral: `
    ╔═══════╗
    ║ ◉ _ ◉ ║
    ║  ─┼─  ║
    ╚═══════╝
    `,
        withered: `
    ╔═══════╗
    ║ x _ x ║
    ║  /|\\  ║
    ╚═══════╝
    `,
    },
    // Evolved form (Level 5-9)
    evolved: {
        happy: `
   ╔═════════════╗
   ║   ★ ◕‿◕ ★   ║
   ║    \\█▀█/    ║
   ║     ╱ ╲     ║
   ╚═════════════╝
    `,
        neutral: `
   ╔═════════════╗
   ║   ☆ ◉_◉ ☆   ║
   ║    ─█─█─    ║
   ║     ╱ ╲     ║
   ╚═════════════╝
    `,
        withered: `
   ╔═════════════╗
   ║   ✕ x_x ✕   ║
   ║    /█▄█\\    ║
   ║     ╱ ╲     ║
   ╚═════════════╝
    `,
    },
    // Ultimate form (Level 10+)
    ultimate: {
        happy: `
  ╔═══════════════════╗
  ║     ✦ ✦ ✦ ✦ ✦     ║
  ║   ╭─────────────╮ ║
  ║   │  ◈  ▽  ◈  │ ║
  ║   │    \\▓▓/    │ ║
  ║   ╰─────────────╯ ║
  ║       ⟨⟨ ⟩⟩       ║
  ╚═══════════════════╝
    `,
        neutral: `
  ╔═══════════════════╗
  ║     ◇ ◇ ◇ ◇ ◇     ║
  ║   ╭─────────────╮ ║
  ║   │  ◈  _  ◈  │ ║
  ║   │    ─▓▓─    │ ║
  ║   ╰─────────────╯ ║
  ║       ⟨⟨ ⟩⟩       ║
  ╚═══════════════════╝
    `,
        withered: `
  ╔═══════════════════╗
  ║     ✕ ✕ ✕ ✕ ✕     ║
  ║   ╭─────────────╮ ║
  ║   │  ×  _  ×  │ ║
  ║   │    /▓▓\\    │ ║
  ║   ╰─────────────╯ ║
  ║       ⟨⟨ ⟩⟩       ║
  ╚═══════════════════╝
    `,
    },
};

function getEvolutionStage(level: number): 'base' | 'evolved' | 'ultimate' {
    if (level >= 10) return 'ultimate';
    if (level >= 5) return 'evolved';
    return 'base';
}

function getRandomDialogue(state: FamiliarState): string {
    const dialogues = FAMILIAR_DIALOGUE[state];
    return dialogues[Math.floor(Math.random() * dialogues.length)];
}

export function DigitalFamiliar({ level, state, levelUpTriggered }: DigitalFamiliarProps) {
    const [dialogue, setDialogue] = useState('');
    const evolutionStage = getEvolutionStage(level);
    const asciiArt = ASCII_ART[evolutionStage][state];

    useEffect(() => {
        setDialogue(getRandomDialogue(state));

        // Change dialogue every 8 seconds
        const interval = setInterval(() => {
            setDialogue(getRandomDialogue(state));
        }, 8000);

        return () => clearInterval(interval);
    }, [state]);

    // Update dialogue on level up
    useEffect(() => {
        if (levelUpTriggered) {
            setDialogue('>>> LEVEL UP! <<<');
        }
    }, [levelUpTriggered]);

    return (
        <div className="flex flex-col items-center">
            {/* Evolution Stage Label */}
            <div className="text-[8px] mb-2 opacity-60">
                {evolutionStage === 'base' && '[ FAMILIAR v1.0 ]'}
                {evolutionStage === 'evolved' && '[ FAMILIAR v2.0 EVOLVED ]'}
                {evolutionStage === 'ultimate' && '[ FAMILIAR v3.0 ULTIMATE ]'}
            </div>

            {/* ASCII Art Character */}
            <div
                className={`
          font-mono text-[10px] sm:text-xs leading-tight whitespace-pre
          ${state === 'happy' ? 'text-[#39FF14] neon-text' : ''}
          ${state === 'neutral' ? 'text-[#39FF14]' : ''}
          ${state === 'withered' ? 'text-[#FF0040]' : ''}
          ${levelUpTriggered ? 'animate-level-up' : 'animate-float'}
        `}
            >
                {asciiArt}
            </div>

            {/* Level Badge */}
            <div
                className={`
          mt-2 px-4 py-1 border-2 text-[10px]
          ${state === 'happy' ? 'border-[#FF00FF] text-[#FF00FF]' : 'border-[#39FF14] text-[#39FF14]'}
        `}
            >
                LV.{level}
            </div>

            {/* Speech Bubble */}
            <div className="speech-bubble w-full max-w-[280px] text-center mt-4">
                <span className="animate-blink">▶</span> {dialogue}
            </div>
        </div>
    );
}
