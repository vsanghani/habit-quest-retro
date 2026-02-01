'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface AddHabitModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (title: string, mana: number) => void;
}

export function AddHabitModal({ isOpen, onClose, onAdd }: AddHabitModalProps) {
    const [title, setTitle] = useState('');
    const [mana, setMana] = useState(5);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim()) {
            onAdd(title.trim(), mana);
            setTitle('');
            setMana(5);
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="modal-overlay"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25 }}
                        className="modal-content"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-[10px] sm:text-xs neon-text">
                                ═══ NEW HABIT ═══
                            </h2>
                            <button
                                onClick={onClose}
                                className="text-[#FF0040] hover:text-[#FF00FF] transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            {/* Title Input */}
                            <div className="mb-6">
                                <label className="block text-[8px] mb-2 opacity-60">
                                    HABIT NAME:
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                    placeholder="Enter habit..."
                                    className="retro-input"
                                    maxLength={30}
                                    autoFocus
                                />
                            </div>

                            {/* Mana Slider */}
                            <div className="mb-6">
                                <label className="block text-[8px] mb-2 opacity-60">
                                    MANA VALUE: {mana}
                                </label>
                                <div className="flex items-center gap-4">
                                    <span className="text-[8px]">1</span>
                                    <input
                                        type="range"
                                        min="1"
                                        max="10"
                                        value={mana}
                                        onChange={e => setMana(parseInt(e.target.value))}
                                        className="flex-1 h-2 appearance-none bg-[#39FF14]/20 rounded cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none 
                      [&::-webkit-slider-thumb]:w-4 
                      [&::-webkit-slider-thumb]:h-4 
                      [&::-webkit-slider-thumb]:bg-[#39FF14] 
                      [&::-webkit-slider-thumb]:border-2 
                      [&::-webkit-slider-thumb]:border-[#050505]
                      [&::-webkit-slider-thumb]:cursor-pointer"
                                    />
                                    <span className="text-[8px]">10</span>
                                </div>
                                <div className="mt-2 text-[8px] text-[#FF00FF]">
                                    XP PER CHECK-IN: +{mana * 10}
                                </div>
                            </div>

                            {/* XP Preview */}
                            <div className="retro-card mb-6 text-center">
                                <div className="text-[8px] opacity-60 mb-1">HABIT PREVIEW</div>
                                <div className="text-[10px]">&quot;{title || '...'}&quot;</div>
                                <div className="text-[8px] text-[#FF00FF] mt-1">
                                    ⚡ +{mana * 10} XP | +{mana} MANA
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="retro-button flex-1 text-[8px]"
                                    style={{ borderColor: '#FF0040', color: '#FF0040' }}
                                >
                                    CANCEL
                                </button>
                                <button
                                    type="submit"
                                    disabled={!title.trim()}
                                    className="retro-button retro-button-pink flex-1 text-[8px]"
                                >
                                    CREATE
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
