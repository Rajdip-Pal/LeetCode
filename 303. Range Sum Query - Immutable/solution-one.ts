class NumArray {
    private prefix_sum: number[];

    constructor(nums: number[]) {
        this.prefix_sum = new Array(nums.length);
        nums.reduce((prev, val, i) => this.prefix_sum[i] = prev + val, 0);
    }

    sumRange(left: number, right: number): number {
        return this.prefix_sum[right] - (left > 0 ? this.prefix_sum[left - 1] : 0);
    }
}
