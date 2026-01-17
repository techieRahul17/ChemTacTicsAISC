import type { Player } from '../types';

export const FORMATION_LINKS = [
    [0, 1], [0, 4], [1, 2], [4, 3],
    [1, 5], [2, 5], [2, 6], [3, 6], [3, 7], [4, 7],
    [5, 8], [6, 9], [7, 10], [5, 6], [6, 7]
];

export const getLinkStatus = (p1: Player | null, p2: Player | null) => {
    if (!p1 || !p2) return 'none';
    if (p1.club === p2.club) return 'perfect';
    if (p1.nation === p2.nation) return 'strong';
    return 'weak';
};

export const calculateChemistry = (squad: (Player | null)[]) => {
    let score = 0;
    FORMATION_LINKS.forEach(([i1, i2]) => {
        const p1 = squad[i1];
        const p2 = squad[i2];
        const status = getLinkStatus(p1, p2);
        if (status === 'perfect') score += 3;
        else if (status === 'strong') score += 2;
        else if (status === 'weak') score += 1;
    });
    return score;
};