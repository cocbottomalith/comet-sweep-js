// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 510,
  playerSpeed: 6.5,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Grid Zero', orbs: 11, orbSpeed: 2.75, spawnRate: 0.95 },
  { id: 2, name: 'Astral Loop', orbs: 15, orbSpeed: 3.35, spawnRate: 1.2 },
  { id: 3, name: 'Phase Edge', orbs: 19, orbSpeed: 4.05, spawnRate: 1.45 },
  { id: 4, name: 'Phase Ridge', orbs: 23, orbSpeed: 4.5, spawnRate: 1.65 },
  { id: 5, name: 'Sweep Apex', orbs: 28, orbSpeed: 5.0, spawnRate: 1.9 },
  { id: 6, name: 'Comet Vortex', orbs: 32, orbSpeed: 5.3, spawnRate: 2.05 },
];
