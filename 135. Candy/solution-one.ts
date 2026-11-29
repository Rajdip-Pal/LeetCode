function candy(ratings: number[]): number {
    const n = ratings.length;

    const candies = new Array(n).fill(1);
    const rating_with_index = ratings.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);

    for (const [r, i] of rating_with_index) {
        if (i > 0 && r > ratings[i - 1]) {
            candies[i] = Math.max(candies[i], candies[i - 1] + 1);
        }

        if (i < n - 1 && r > ratings[i + 1]) {
            candies[i] = Math.max(candies[i], candies[i + 1] + 1);
        }
    }

    return candies.reduce((p, v) => p + v, 0);
}