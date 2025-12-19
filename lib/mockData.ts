import { Character, Item, ElementType } from '@/types/game';

export const MOCK_CHARACTERS: Character[] = [
    {
        id: 'hydrogen-001',
        name: 'Hydrogen',
        element: 'Hydrogen',
        level: 1,
        experience: 0,
        isDead: false,
        stats: {
            hp: 100,
            maxHp: 100,
            energy: 50,
            maxEnergy: 50,
            defense: 5,
            attack: 10,
            critChance: 0.05,
            haste: 1.0,
            hpRegen: 0,
            energyRegen: 1.0,
        },
        skills: [
            {
                id: 'h-light-1',
                name: 'Proton Strike',
                description: 'A quick strike of pure energy.',
                type: 'Light',
                cooldown: 0.5,
                castTime: 0,
                damage: 15,
                cost: 5,
                icon: 'Zap',
            },
            {
                id: 'h-heavy-1',
                name: 'Atomic Blast',
                description: 'Charge energy for a heavy impact.',
                type: 'Heavy',
                cooldown: 3,
                castTime: 1.5,
                damage: 40,
                cost: 20,
                icon: 'Target',
            }
        ]
    },
    {
        id: 'lithium-001',
        name: 'Lithium',
        element: 'Lithium',
        level: 1,
        experience: 0,
        isDead: false,
        stats: {
            hp: 120,
            maxHp: 120,
            energy: 40,
            maxEnergy: 40,
            defense: 8,
            attack: 12,
            critChance: 0.1,
            haste: 0.9,
            hpRegen: 2, // Lithium batteries regen?
            energyRegen: 1.5,
        },
        skills: []
    }
];

export const MOCK_ITEMS: Item[] = [
    {
        id: 'item-sword-1',
        name: 'Basic Katana',
        description: 'A sharp blade for beginners.',
        type: 'Weapon',
        rarity: 'Common',
        value: 10,
        stats: { attack: 5 },
        icon: 'Sword'
    },
    {
        id: 'item-potion-1',
        name: 'Energy Drink',
        description: 'Restores 20 energy.',
        type: 'Infuser',
        rarity: 'Common',
        value: 5,
        effect: 'Restore 20 Energy',
        icon: 'FlaskConical'
    }
];
