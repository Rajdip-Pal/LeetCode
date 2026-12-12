const compare = (a: number, b: number) => Math.abs(b) - Math.abs(a);

function maxProduct(nums: number[]): number {
    const n = nums.length;
    let a = 0, b = 0;

    for (let i = 0; i < n; i++) {
        if (compare(a, nums[i]) > 0) [a, b] = [nums[i], a];
        else if (compare(b, nums[i]) > 0) b = nums[i];
    }

    return Math.abs(a * b * 1e5);
};