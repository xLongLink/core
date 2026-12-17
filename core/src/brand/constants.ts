// # Colors
export const black = '#070708';
export const graphite = '#202021';
export const ink = '#f6f6f6';
export const chalk = '#f5efdd';
export const amber = '#ffb020';
export const silver = '#c4cdd0';

// # Typography
export const sans = 'Geist Variable';
export const mono = 'Geist Mono Variable';
export const handwriting = 'Caveat Variable';

// # Logo
export const logoPaths = [
    'M46 198 130 30 142 54 70 198Z',
    'M100.416408 164 148.708204 67.416408 160.708204 91.416408 124.416408 164Z',
    'M94.416408 176H196L207 198H83.416408Z',
    'M40 210H213L222 228H31Z'
] as const;
export const logoPath = logoPaths.join(' ');

// # Borders
export const borders = {
    sketch: {
        viewBox: '0 0 808 308',
        path: `M14 3 C165 6 323 7 794 3 Q804 3 803 14
            C801 106 802 206 805 294 Q805 305 794 305
            C598 307 390 307 14 305 Q3 305 4 294
            C7 232 6 158 3 14 Q3 3 14 3 Z
            M14 4 C241 1 479 1 794 4 Q804 4 804 14
            C805 87 806 168 804 294 Q804 304 794 304
            C493 301 183 302 14 304 Q4 304 4 294
            C1 220 1 136 4 14 Q4 4 14 4 Z`
    },
    command: {
        viewBox: '0 0 308 62',
        path: `M15 4 Q3 3 4 15 L3 47 Q4 59 15 58 C92 59 210 56 293 59
            Q305 59 304 47 L304 15 Q304 3 293 4 C222 3 96 6 15 4 Z
            M15 3 Q4 4 4 15 L5 47 Q4 58 15 58 C119 56 187 60 293 58
            Q304 57 303 47 L305 15 Q304 4 293 4 C173 6 88 2 15 3 Z`
    }
};
