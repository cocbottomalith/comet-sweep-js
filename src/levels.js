// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 460,
  playerSpeed: 5.9,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Grid Zero', orbs: 11, orbSpeed: 2.75, spawnRate: 0.95 },
  { id: 2, name: 'Astral Loop', orbs: 15, orbSpeed: 3.35, spawnRate: 1.2 },
  { id: 3, name: 'Phase Edge', orbs: 19, orbSpeed: 4.05, spawnRate: 1.45 },
  { id: 4, name: 'Phase Ridge', orbs: 23, orbSpeed: 4.5, spawnRate: 1.65 },
  { id: 5, name: 'Sweep Apex', orbs: 27, orbSpeed: 4.9, spawnRate: 1.85 },
];
