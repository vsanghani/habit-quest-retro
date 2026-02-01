'use client';

interface StatsBarProps {
    hp: number;
    maxHp: number;
    xp: number;
    level: number;
}

export function StatsBar({ hp, maxHp, xp, level }: StatsBarProps) {
    const hpPercent = (hp / maxHp) * 100;
    const xpForCurrentLevel = xp % 100;
    const xpPercent = xpForCurrentLevel;

    return (
        <div className="retro-card mb-6">
            <div className="flex flex-col gap-4">
                {/* HP Bar */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[8px] text-[#FF0040]">♥ HP</span>
                        <span className="text-[8px]">{hp}/{maxHp}</span>
                    </div>
                    <div className="progress-bar progress-bar-hp">
                        <div
                            className="progress-bar-fill transition-all duration-500"
                            style={{
                                width: `${hpPercent}%`,
                                background: hpPercent <= 30
                                    ? '#FF0040'
                                    : hpPercent <= 60
                                        ? '#FF6B00'
                                        : '#39FF14'
                            }}
                        />
                    </div>
                </div>

                {/* XP Bar */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[8px] text-[#FF00FF]">★ XP</span>
                        <span className="text-[8px]">{xpForCurrentLevel}/100 (Total: {xp})</span>
                    </div>
                    <div className="progress-bar progress-bar-xp">
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${xpPercent}%` }}
                        />
                    </div>
                </div>

                {/* Level Display */}
                <div className="flex justify-center">
                    <div className="px-6 py-2 border-2 border-[#FF00FF] text-[#FF00FF] text-[10px]">
                        LEVEL {level}
                    </div>
                </div>
            </div>
        </div>
    );
}
