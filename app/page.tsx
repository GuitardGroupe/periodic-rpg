'use client'; // Needs client for store

import { useGameStore } from '@/store/gameStore';
import { Lobby } from '@/components/game/Lobby';
import { CombatScreen } from '@/components/game/CombatScreen';

export default function Home() {
  const currentView = useGameStore((state) => state.currentView);

  return (
    <main className="flex-1 flex flex-col h-full bg-black">
      {currentView === 'LOBBY' && <Lobby />}
      {currentView === 'COMBAT_TRAINING' && <CombatScreen />}
    </main>
  );
}
