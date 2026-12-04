function uniquePathsWithObstacles(grid: number[][]): number {
    if (grid[0][0] === 1) return 0;

    const m = grid.length;
    const n = grid[0].length;

    const dp = new Array(m).fill(0).map(() => new Array(n).fill(0));

    dp[0][0] = 1;

    for (let i = 1; i < m; i++) {
        if (grid[i][0] === 1) continue;
        dp[i][0] = dp[i - 1][0];
    }

    for (let i = 1; i < n; i++) {
        if (grid[0][i] === 1) continue;
        dp[0][i] = dp[0][i - 1];
    }

    for (let i = 1; i < m; i++)
        for (let j = 1; j < n; j++) {
            if (grid[i][j] === 1) continue;
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
        }

    return dp[m - 1][n - 1];
};