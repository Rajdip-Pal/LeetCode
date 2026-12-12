function arrayChange(nums: number[], operations: number[][]): number[] {
    const mp: Map<number, number> = new Map();
    nums.forEach((v, i) => mp.set(v, i));

    for (const [from, to] of operations) {
        nums[mp.get(from)!] = to;
        mp.set(to, mp.get(from)!);
        mp.delete(from);
    }

    return nums;
};