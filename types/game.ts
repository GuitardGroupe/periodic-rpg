export type ElementType = 'Hydrogen' | 'Helium' | 'Lithium' | 'Beryllium' | 'Boron' | 'Carbon' | 'Nitrogen' | 'Oxygen' | 'Fluorine' | 'Neon'; // Add more as needed

export interface BaseStats {
    hp: number;
    maxHp: number;
    energy: number;
    maxEnergy: number;
    defense: number;
    attack: number;
    critChance: number; // percentage
    haste: number; // coefficient for cooldown reduction
    hpRegen: number;
    energyRegen: number;
}

export interface Skill {
    id: string;
    name: string;
    description: string;
    type: 'Light' | 'Heavy' | 'Control' | 'Ultimate';
    cooldown: number; // in seconds
    castTime: number; // in seconds
    damage?: number;
    healing?: number;
    cost: number; // energy cost
    icon: string; // lucide icon name or image path
    animation?: string; // name of animation to play
}

export interface Character {
    id: string;
    name: string;
    element: ElementType;
    level: number;
    experience: number;
    stats: BaseStats;
    skills: Skill[];
    isDead: boolean;
    skin?: string;
}

export type ItemType = 'Weapon' | 'Outfit' | 'Accessory' | 'Processor' | 'Infuser' | 'Material';

export interface Item {
    id: string;
    name: string;
    description: string;
    type: ItemType;
    rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
    stats?: Partial<BaseStats>;
    effect?: string; // Description of special effect
    value: number; // Gold value
    icon: string;
}

export type GameView = 'LOBBY' | 'COMBAT_TRAINING' | 'COMBAT_ADVENTURE' | 'INVENTORY';

export interface PlayerState {
    currentView: GameView;
    crystalLevel: number;
    shards: number; // "éclats de cristal"
    gold: number;
    activeCharacter: Character | null;
    roster: Character[]; // Unlocked characters
    inventory: Item[];
    bank: Item[]; // Bank storage
}
