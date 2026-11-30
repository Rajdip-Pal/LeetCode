function minimumOperations(grid: number[][]): number {
    const m = grid.length, n = grid[0].length;
    const memo: number[][] = new Array(n).fill(0).map(() => new Array(10).fill(-1));

    const dp = (col: number, prev: number): number => {
        if (col === n) return 0;
        if (prev !== -1 && memo[col][prev] !== -1) return memo[col][prev];

        const freq: number[] = new Array(10).fill(0);
        for (let i = 0; i < m; i++) freq[grid[i][col]]++;

        let ans: number = Infinity;
        for (let i = 0; i < 10; i++) {
            if (i === prev) continue;
            ans = Math.min(ans, m - freq[i] + dp(col + 1, i));
        }

        return memo[col][prev] = ans;
    }

    return dp(0, -1);
};