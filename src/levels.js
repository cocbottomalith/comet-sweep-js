// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 520,
  playerSpeed: 6.7,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Grid Zero', orbs: 11, orbSpeed: 2.7, spawnRate: 0.9 },
  { id: 2, name: 'Astral Loop', orbs: 15, orbSpeed: 3.3, spawnRate: 1.15 },
  { id: 3, name: 'Phase Edge', orbs: 19, orbSpeed: 4.0, spawnRate: 1.4 },
  { id: 4, name: 'Phase Ridge', orbs: 23, orbSpeed: 4.45, spawnRate: 1.6 },
  { id: 5, name: 'Sweep Apex', orbs: 28, orbSpeed: 4.95, spawnRate: 1.85 },
  { id: 6, name: 'Comet Vortex', orbs: 32, orbSpeed: 5.25, spawnRate: 2.0 },
];
