'use client';

import React, { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Zap, Shield, Sword, User, Box, Play, Coins, Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';
import { CharacterSelection } from './CharacterSelection';

export const Lobby = () => {
    const { crystalLevel, activeCharacter, gold } = useGameStore();
    const [showSelection, setShowSelection] = useState(false);

    return (
        <div className="flex flex-col h-full w-full bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black p-4 gap-6 relative overflow-hidden">

            {showSelection && (
                <CharacterSelection
                    onSelect={() => setShowSelection(false)}
                    onBack={() => setShowSelection(false)}
                />
            )}

            {/* Header Stats */}
            <header className="flex justify-between items-center z-10">
                <div className="flex items-center gap-2 text-cyan-400">
                    <Hexagon size={20} className="fill-cyan-950/50" />
                    <span className="font-bold tracking-widest">CRYSTAL LVL {crystalLevel}</span>
                </div>
                <div className="flex items-center gap-2 text-yellow-500">
                    <Coins size={20} />
                    <span className="font-bold">{gold}</span>
                </div>
            </header>

            {/* Main Visual - Crystal / Character */}
            <div className="flex-1 flex flex-col items-center justify-center relative">
                <div className="absolute inset-0 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

                {activeCharacter ? (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative z-10 text-center"
                    >
                        <div className="w-48 h-48 mx-auto bg-linear-to-b from-cyan-500/20 to-transparent rounded-full border border-cyan-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                            {/* Element Symbol Placeholder */}
                            <span className="text-6xl font-black text-white">{activeCharacter.element.substring(0, 2).toUpperCase()}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-1">{activeCharacter.name}</h2>
                        <p className="text-cyan-400 text-sm tracking-wider uppercase">Level {activeCharacter.level}</p>

                        <div className="grid grid-cols-3 gap-4 mt-8 w-full max-w-xs mx-auto">
                            <div className="bg-slate-900/50 p-2 rounded border border-slate-800 flex flex-col items-center">
                                <Sword size={16} className="text-red-400 mb-1" />
                                <span className="text-xs text-slate-400">ATK</span>
                                <span className="font-bold">{activeCharacter.stats.attack}</span>
                            </div>
                            <div className="bg-slate-900/50 p-2 rounded border border-slate-800 flex flex-col items-center">
                                <Shield size={16} className="text-blue-400 mb-1" />
                                <span className="text-xs text-slate-400">DEF</span>
                                <span className="font-bold">{activeCharacter.stats.defense}</span>
                            </div>
                            <div className="bg-slate-900/50 p-2 rounded border border-slate-800 flex flex-col items-center">
                                <Zap size={16} className="text-yellow-400 mb-1" />
                                <span className="text-xs text-slate-400">NRG</span>
                                <span className="font-bold">{activeCharacter.stats.maxEnergy}</span>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <div className="text-center z-10">
                        <div className="w-32 h-32 mx-auto bg-slate-900 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center mb-4">
                            <User size={40} className="text-slate-600" />
                        </div>
                        <p className="text-slate-400 mb-4">No Active Element</p>
                        <Button variant="cyber" onClick={() => setShowSelection(true)}>ACTIVATE CRYSTAL</Button>
                    </div>
                )}
            </div>

            {/* Action Menu */}
            <nav className="grid grid-cols-2 gap-3 z-10">
                <Card
                    variant="cyber"
                    className="col-span-2 flex items-center justify-between p-4 cursor-pointer hover:bg-slate-900/80 transition-colors group"
                    onClick={() => useGameStore.getState().setView('COMBAT_TRAINING')}
                >
                    <div>
                        <h3 className="font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">ACTION</h3>
                        <p className="text-xs text-slate-400">Training / Adventure / Duel</p>
                    </div>
                    <Play className="text-cyan-500 fill-cyan-500/20" />
                </Card>

                <Button variant="secondary" className="h-20 flex-col gap-1 hover:bg-slate-800" onClick={() => setShowSelection(true)}>
                    <User size={20} />
                    <span className="text-xs">CHARACTERS</span>
                </Button>

                <Button variant="secondary" className="h-20 flex-col gap-1 hover:bg-slate-800">
                    <Box size={20} />
                    <span className="text-xs">INVENTORY</span>
                </Button>
            </nav>

        </div>
    );
};
