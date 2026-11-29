function findCheapestPrice(n: number, flights: number[][], src: number, dst: number, k: number): number {
    const dp = Array.from({ length: n }, () => Array.from({ length: n }, () => Array.from({ length: k + 1 }, () => Infinity)));
    const incoming: Record<number, number[]> = {};

    for (const [from, to, price] of flights) {
        dp[from][to][0] = price;

        if (!incoming[to]) incoming[to] = new Array();
        incoming[to].push(from);
    }

    dp[src][src][0] = 0;

    for (let x = 1; x <= k; x++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (incoming[j])
                    for (const from of incoming[j]) {
                        dp[i][j][x] = Math.min(dp[i][j][x], dp[i][from][x - 1] + dp[from][j][0])
                    }
            }
        }
    }

    const ans = Math.min(...dp[src][dst]);
    return ans === Infinity ? -1 : ans;
};