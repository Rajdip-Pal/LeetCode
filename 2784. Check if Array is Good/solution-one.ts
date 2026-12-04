function isGood(nums: number[]): boolean {
    const n = nums.length;
    const count = new Array(n).fill(0);

    for (let i = 0; i < n; i++) { if (nums[i] >= n) return false; count[nums[i]]++; }
    for (let i = 1; i < n - 1; i++) if (count[i] !== 1) return false;

    return true;
};