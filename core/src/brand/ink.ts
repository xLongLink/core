import { amber, chalk } from './constants.js';

// # Colors
export const paper = 'light-dark(#fafafa, #191919)';
export const pencil = `light-dark(#242322, ${chalk})`;
export const accent = `light-dark(#b56c00, ${amber})`;

// # Paths
/** Arrow pointing to the origin, with the tail on the upper right. */
export const arrow = 'M152 -38 C111 -55 46 -51 0 0 Q6 -18 9 -31 Q6 -18 0 0 L34 -6';
export const underline = 'M0 0 Q114 -12 254 -5 Q200 -5 175 2';

// # Hatching
export const hatch = { path: 'M2 0Q0 44 2 84M6 0L7 28 6 84M9 15L9 65', width: 10, height: 84, angle: 35 } as const;
