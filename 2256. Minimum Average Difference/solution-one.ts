function prefix_sum(nums: number[]): number[] {
    const arr = new Array(nums.length + 1).fill(0);
    nums.reduce((prev, val, i) => arr[i + 1] = prev + val, 0);
    return arr;
}

function minimumAverageDifference(nums: number[]): number {
    const n = nums.length;
    const prefix = prefix_sum(nums);

    let min_i = 0, min_avg_diff = Infinity;

    for (let elem = 1; elem <= n; elem++) {
        const avg_diff =
            Math.abs(
                Math.floor(prefix[elem] / elem) -
                Math.floor(
                    (prefix[n] - prefix[elem]) / ((n - elem) === 0 ? 1 : (n - elem))
                )
            );

        if (avg_diff < min_avg_diff) {
            min_avg_diff = avg_diff;
            min_i = elem - 1;
        }
    }

    return min_i;
};