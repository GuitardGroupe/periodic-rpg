import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { Zap, Sword, Clock } from 'lucide-react';

export const CombatScreen = () => {
    const { activeCharacter, setView, addGold, updateCharacterExp } = useGameStore();

    const [combatTimer, setCombatTimer] = useState(90); // 1min 30s
    const [enemyHp, setEnemyHp] = useState(1000);
    const maxEnemyHp = 1000;

    // Local state for combat resources (sync with store later if needed, but faster locally)
    const [currentHp, setCurrentHp] = useState(activeCharacter?.stats.hp || 100);
    const [currentEnergy, setCurrentEnergy] = useState(activeCharacter?.stats.energy || 50);
    const [cooldowns, setCooldowns] = useState<Record<string, number>>({});
    const [logs, setLogs] = useState<string[]>([]);
    const [isVictory, setIsVictory] = useState(false);

    // Timer Effect
    useEffect(() => {
        if (isVictory) return;
        const interval = setInterval(() => {
            setCombatTimer((prev) => {
                if (prev <= 0) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [isVictory]);

    // Regen & Cooldowns Effect (Fast tick)
    useEffect(() => {
        if (isVictory || combatTimer <= 0) return;

        const tickRate = 100; // 0.1s
        const interval = setInterval(() => {
            // Reduce Cooldowns
            setCooldowns((prev) => {
                const next = { ...prev };
                let changed = false;
                Object.keys(next).forEach((key) => {
                    if (next[key] > 0) {
                        next[key] = Math.max(0, next[key] - 0.1);
                        changed = true;
                    }
                });
                return changed ? next : prev;
            });

            // Regen
            setCurrentEnergy((prev) => Math.min(activeCharacter?.stats.maxEnergy || 100, prev + (activeCharacter?.stats.energyRegen || 1) * 0.1));

        }, tickRate);
        return () => clearInterval(interval);
    }, [activeCharacter, isVictory, combatTimer]);


    const handleSkill = (skillId: string, index: number) => {
        // Mock skill data since we don't have full skill objects in the grid yet
        // In real impl, we'd lookup skill from activeCharacter.skills
        const skill = activeCharacter?.skills[index] || {
            id: `skill-${index}`,
            name: `Skill ${index + 1}`,
            damage: 10 + (index * 10),
            cost: 5 + (index * 5),
            cooldown: 2 + index
        };

        if (cooldowns[skill.id] > 0) return;
        if (currentEnergy < skill.cost) {
            setLogs(prev => [`Not enough energy!`, ...prev.slice(0, 4)]);
            return;
        }

        // Execute
        setCurrentEnergy(prev => prev - skill.cost);
        setCooldowns(prev => ({ ...prev, [skill.id]: skill.cooldown }));

        // Damage Logic
        const baseDamage = skill.damage || 0;
        const damage = baseDamage * (1 + (activeCharacter?.stats.attack || 10) / 100); // Simplified formula
        const finalDamage = Math.floor(damage);

        setEnemyHp(prev => {
            const measured = prev - finalDamage;
            if (measured <= 0) {
                handleVictory();
                return 0;
            }
            return measured;
        });

        setLogs(prev => [`Hit dummy for ${finalDamage} dmg!`, ...prev.slice(0, 4)]);
    };

    const handleVictory = () => {
        setIsVictory(true);
        // Add rewards logic here
        addGold(50);
        updateCharacterExp(100);
    };

    if (isVictory) {
        return (
            <div className="flex flex-col h-full items-center justify-center bg-slate-950 p-4 space-y-6">
                <h1 className="text-4xl font-bold text-yellow-400 mb-4 animate-bounce">VICTORY!</h1>
                <Card className="p-6 bg-slate-900 border-yellow-500/50 w-full max-w-sm text-center">
                    <p className="text-slate-400">You defeated the Training Dummy!</p>
                    <div className="flex justify-center gap-4 mt-4">
                        <div className="text-yellow-500 font-bold">+50 Gold</div>
                        <div className="text-cyan-400 font-bold">+100 XP</div>
                    </div>
                </Card>
                <Button variant="cyber" onClick={() => setView('LOBBY')} className="w-full max-w-sm">RETURN TO LOBBY</Button>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full w-full bg-slate-950 relative overflow-hidden">
            {/* Top Bar - Timer & Exit */}
            <div className="flex justify-between items-center p-2 bg-slate-900/80 border-b border-slate-800 z-10">
                <span className="text-xs text-slate-400">TRAINING MODE</span>
                <div className="flex items-center gap-2 text-xl font-mono font-bold text-yellow-500 bg-black px-3 py-1 rounded border border-yellow-500/30">
                    <Clock size={16} />
                    {combatTimer}s
                </div>
                <Button variant="ghost" size="sm" onClick={() => setView('LOBBY')} className="text-red-400 hover:text-red-300">
                    ESCAPE
                </Button>
            </div>

            {/* Combat Arena */}
            <div className="flex-1 flex flex-col justify-center items-center relative p-4 gap-4">

                {/* Opponent */}
                <div className="w-full max-w-xs flex flex-col items-center gap-2">
                    <div className="w-full flex justify-between text-xs text-slate-400 px-1">
                        <span>Training Dummy</span>
                        <span>{Math.floor(enemyHp)} / {maxEnemyHp}</span>
                    </div>
                    {/* HP Bar */}
                    <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700 relative">
                        <motion.div
                            className="h-full bg-red-600"
                            initial={{ width: '100%' }}
                            animate={{ width: `${(enemyHp / maxEnemyHp) * 100}%` }}
                            transition={{ type: "spring", stiffness: 100 }}
                        />
                    </div>

                    {/* Avatar */}
                    <motion.div
                        animate={enemyHp < maxEnemyHp ? { x: [0, 5, -5, 0] } : {}}
                        className="w-32 h-32 bg-slate-900 rounded-xl border border-slate-700 flex items-center justify-center shadow-lg transform rotate-3"
                    >
                        <Sword size={40} className="text-red-500" />
                    </motion.div>
                </div>

                {/* Logs Overlay */}
                <div className="absolute top-1/2 left-0 right-0 flex flex-col items-center pointer-events-none gap-1">
                    {logs.map((log, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-xs font-bold text-yellow-400 bg-black/50 px-2 rounded"
                        >
                            {log}
                        </motion.span>
                    ))}
                </div>

                {/* Player */}
                <div className="w-full max-w-xs flex flex-col items-center gap-2 mt-auto">
                    {/* Avatar */}
                    <div className="w-24 h-24 bg-cyan-950/30 rounded-full border border-cyan-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.2)] mb-2">
                        <span className="text-3xl font-black text-cyan-400">{activeCharacter?.element.substring(0, 2).toUpperCase()}</span>
                    </div>

                    {/* HP Bar */}
                    <div className="w-full space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-white font-bold">{activeCharacter?.name}</span>
                            <span className="text-green-400">{Math.floor(currentHp)} HP</span>
                        </div>
                        <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <div className="h-full bg-green-500 w-full" style={{ width: `${(currentHp / (activeCharacter?.stats.maxHp || 100)) * 100}%` }} />
                        </div>
                    </div>

                    {/* Energy Bar */}
                    <div className="w-full space-y-1">
                        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <motion.div
                                className="h-full bg-yellow-400"
                                animate={{ width: `${(currentEnergy / (activeCharacter?.stats.maxEnergy || 100)) * 100}%` }}
                            />
                        </div>
                        <div className="text-right text-[10px] text-yellow-500">{Math.floor(currentEnergy)} NRG</div>
                    </div>
                </div>

            </div>

            {/* Control Panel (Skills) */}
            <div className="h-48 bg-slate-900 border-t border-slate-800 p-4 grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((i) => {
                    const skillRef = activeCharacter?.skills[i];
                    const skillId = skillRef?.id || `skill-${i}`;
                    const cooldown = cooldowns[skillId] || 0;

                    return (
                        <Button
                            key={i}
                            variant="cyber"
                            disabled={cooldown > 0}
                            className="h-full flex-col gap-1 text-xs border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500 relative overflow-hidden"
                            onClick={() => handleSkill(skillId, i)}
                        >
                            {cooldown > 0 && (
                                <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-10 text-xl font-bold text-white">
                                    {Math.ceil(cooldown)}
                                </div>
                            )}
                            <Zap size={20} />
                            <span className="truncate w-full text-center">{skillRef?.name || `Skill ${i + 1}`}</span>
                            <span className="text-[10px] text-slate-500">{skillRef ? `${skillRef.cost} NRG` : '5 NRG'}</span>
                        </Button>
                    )
                })}
            </div>

        </div>
    );
};
