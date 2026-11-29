function distributeCandies(candyType: number[]): number {
    const uniq: Set<number> = new Set(candyType);
    return Math.min(candyType.length / 2, uniq.size);
};