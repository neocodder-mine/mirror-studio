/** Rank caps and stat scaling for the relic calculators. */
export interface RankProgression {
    initial: number;
    factor: number;
}

export interface RelicStat {
    first: number;
    best: number;
    target: number;
    decimals?: number;
    rate?: number;
    divisions?: number;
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
    const progress = stat.rate
        ? Math.expm1(stat.rate * level) / Math.expm1(stat.rate * end)
        : level / end;
    const scaled = base + (stat.target - stat.best) * progress;
    const lower = Math.min(stat.first, stat.target);
    const upper = Math.max(stat.first, stat.target);
    const clamped = Math.min(upper, Math.max(lower, scaled));

    const precision = stat.divisions ?? 10 ** (stat.decimals ?? 0);
    return Math.round(Math.round(clamped * 1e5) / 1e5 * precision) / precision;
}
