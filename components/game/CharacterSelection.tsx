import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CharacterSelectionProps {
    onSelect: () => void;
    onBack: () => void;
}

export const CharacterSelection: React.FC<CharacterSelectionProps> = ({ onSelect, onBack }) => {
    const { roster, setActiveCharacter, activeCharacter } = useGameStore();

    return (
        <div className="absolute inset-0 bg-black/95 z-50 flex flex-col p-4 animate-in fade-in slide-in-from-bottom-10 duration-300">
            <h2 className="text-2xl font-bold text-cyan-400 mb-6 text-center tracking-widest">ACTIVATE ELEMENT</h2>

            <div className="flex-1 overflow-y-auto space-y-4">
                {roster.map((char) => (
                    <Card
                        key={char.id}
                        variant="cyber"
                        className={cn(
                            "flex items-center gap-4 cursor-pointer transition-all border-l-4",
                            activeCharacter?.id === char.id ? "border-l-cyan-400 bg-cyan-950/20" : "border-l-transparent hover:bg-white/5"
                        )}
                        onClick={() => {
                            setActiveCharacter(char.id);
                            onSelect();
                        }}
                    >
                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                            <span className="font-bold text-lg">{char.element.substring(0, 1)}</span>
                        </div>
                        <div>
                            <h3 className="font-bold text-white">{char.name}</h3>
                            <p className="text-xs text-slate-400">Level {char.level}</p>
                        </div>
                        {activeCharacter?.id === char.id && <Check className="ml-auto text-cyan-400" />}
                    </Card>
                ))}
            </div>

            <Button variant="outline" onClick={onBack} className="mt-4">CANCEL</Button>
        </div>
    );
};
