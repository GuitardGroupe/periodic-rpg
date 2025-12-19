import { create } from 'zustand';
import { PlayerState, Character, Item } from '@/types/game';
import { MOCK_CHARACTERS, MOCK_ITEMS } from '@/lib/mockData';

interface GameState extends PlayerState {
    // Actions
    setView: (view: PlayerState['currentView']) => void;
    setActiveCharacter: (characterId: string) => void;
    addGold: (amount: number) => void;
    addItem: (item: Item) => void;
    updateCharacterExp: (amount: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
    currentView: 'LOBBY',
    crystalLevel: 1,
    shards: 0,
    gold: 100,
    activeCharacter: null, // Start with no active character
    roster: MOCK_CHARACTERS, // Start with mocks
    inventory: MOCK_ITEMS,
    bank: [],

    setView: (view) => set({ currentView: view }),

    setActiveCharacter: (id) => set((state) => ({
        activeCharacter: state.roster.find((c) => c.id === id) || null
    })),

    addGold: (amount) => set((state) => ({
        gold: state.gold + amount
    })),

    addItem: (item) => set((state) => ({
        inventory: [...state.inventory, item]
    })),

    updateCharacterExp: (amount) => set((state) => {
        if (!state.activeCharacter) return state;
        // Simple mock logic for leveling up (needs proper curve later)
        const newExp = state.activeCharacter.experience + amount;
        return {
            activeCharacter: {
                ...state.activeCharacter,
                experience: newExp
            }
        };
    })
}));
