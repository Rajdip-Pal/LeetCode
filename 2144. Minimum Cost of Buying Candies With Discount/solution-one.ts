function minimumCost(cost: number[]): number {
    return cost.sort((a, b) => a - b).reduce((p, v, i) => i % 3 === 2 ? p : p + v, 0);
};