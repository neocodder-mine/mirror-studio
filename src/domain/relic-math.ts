/** The rank cap and additive stat scaling used by Reliquified Goety. */
export interface RankProgression {
    initial: number;
    factor: number;
}

export interface RelicStat {
    first: number;
    best: number;
    target: number;
}

export function cap(progression: RankProgression, rank: number): number {
    let level = progression.initial;

    for (let index = 0; index < rank; index++) {
        level += Math.ceil(level * progression.factor);
    }

    return level;
}

export function statValue(stat: RelicStat, level: number, quality: number, end: number): number {
    const base = stat.first + (stat.best - stat.first) * quality / 10;
    const scaled = base + (stat.target - stat.best) * level / end;
    const lower = Math.min(stat.first, stat.target);
    const upper = Math.max(stat.first, stat.target);
    const clamped = Math.min(upper, Math.max(lower, scaled));

    return Math.round(Math.round(clamped * 1e5) / 1e5);
}
