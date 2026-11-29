class NeighborSum {
    readonly n: number;
    mp: Map<number, [number, number]>;

    constructor(private grid: number[][]) {
        this.mp = new Map();
        this.n = grid.length;

        for (let i = 0; i < grid.length; i++)
            for (let j = 0; j < grid[i].length; j++)
                this.mp.set(grid[i][j], [i, j]);
    }

    adjacentSum(value: number): number {
        const loc = this.mp.get(value);
        if (!loc) return 0;

        const [i, j] = loc;
        let result = this.grid[i][j];

        if (i > 0) result += this.grid[i - 1][j];
        if (i < this.n - 1) result += this.grid[i + 1][j];

        if (j > 0) result += this.grid[i][j - 1];
        if (j < this.n - 1) result += this.grid[i][j + 1];

        return result;
    }

    diagonalSum(value: number): number {
        const loc = this.mp.get(value);
        if (!loc) return 0;

        const [i, j] = loc;
        let result = this.grid[i][j];

        if (i > 0 && j > 0) result += this.grid[i - 1][j - 1];
        if (j > 0 && i < this.n - 1) result += this.grid[i + 1][j - 1];

        if (i > 0 && j < this.n - 1) result += this.grid[i - 1][j + 1];
        if (i < this.n - 1 && j < this.n - 1) result += this.grid[i + 1][j + 1];

        return result;
    }
}