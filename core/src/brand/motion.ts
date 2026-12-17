import { logoPaths } from './logo.js';

// Times in seconds, angles in radians.
export const intro = 1.3;
export const outro = 4.6;
export const lock = .94;

export function random(seed: number) {
    const value = Math.sin(seed * 13.531 + 36.452) * 48233.53;
    return value - Math.floor(value);
}

const slope = Math.atan2(-2, 1);
export const loadSteps = [
    { x: 31, y: 219, angle: 0, length: 191, start: .1, duration: .41, turns: [0, .53, .8, 1] },
    { x: 207, y: 187, angle: Math.PI, length: 124, start: .57, duration: .22, turns: [0, .48, 1] },
    { x: 161, y: 67, angle: slope + Math.PI, length: 115, start: .84, duration: .08, turns: [0, 1] },
    { x: 55, y: 204, angle: slope, length: 195, start: .94, duration: .12, turns: [0, 1] }
].map(({ x, y, angle, length, start, duration, turns }, i) => {
    const width = 24 / (turns.length - 1);
    const passes = turns.slice(1).map((end, pass) => ({
        start: turns[pass], end,
        lines: Array.from({ length: width + 4 }, (_, j) => {
            const seed = x + 43 * pass + j;
            const height = -14 + pass * width + j + random(seed);
            return {
                seed, height, offset: (random(seed + 27) - .5) * 16 + height * .55,
                dy: random(seed + 61) * 3 - 1.5, opacity: .42 + random(seed + 5) * .4
            };
        })
    }));
    return { x, y, angle, length, start, duration, passes, path: logoPaths[logoPaths.length - 1 - i] };
});

const last = loadSteps[loadSteps.length - 1];
export const solidAt = last.start + last.duration;

export const guides = [
    [88, 114, 77, -154],
    [169, 108, 77, 154],
    [128, 198, 310, 0],
    [128, 228, 310, 0]
] as const;

export const assembly = logoPaths.map((path, i) => ({
    path, start: lock - .48 - i * .1, duration: .48,
    dx: i < 2 ? -32 : 96, dy: i < 2 ? 64 : 0
}));
