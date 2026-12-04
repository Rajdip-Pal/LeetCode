
class NumArray {
    private block_size: number;
    private blocks: number[];
    private prefix_block_sum: number[];

    constructor(private nums: number[]) {
        const n = nums.length;

        this.block_size = Math.max(1, Math.floor(Math.sqrt(n)));

        const count = Math.ceil(n / this.block_size);

        this.blocks = new Array(count).fill(0);
        this.prefix_block_sum = new Array(count + 1).fill(0);

        for (let i = 0; i < n; i++) {
            this.blocks[Math.floor(i / this.block_size)] += nums[i];
        }

        for (let i = 0; i < count; i++) {
            this.prefix_block_sum[i + 1] = this.prefix_block_sum[i] + this.blocks[i];
        }
    }

    update(index: number, val: number): void {
        const block = Math.floor(index / this.block_size);
        const change = val - this.nums[index];

        this.nums[index] = val;
        this.blocks[block] += change;

        for (let i = block + 1; i < this.prefix_block_sum.length; i++) {
            this.prefix_block_sum[i] += change;
        }
    }

    sumRange(left: number, right: number): number {
        const startBlock = Math.floor(left / this.block_size);
        const endBlock = Math.floor(right / this.block_size);

        let sum = 0;

        if (startBlock === endBlock) {
            for (let i = left; i <= right; i++) {
                sum += this.nums[i];
            }
            return sum;
        }

        const leftEnd = (startBlock + 1) * this.block_size;

        for (let i = left; i < leftEnd; i++) {
            sum += this.nums[i];
        }

        sum += this.prefix_block_sum[endBlock] - this.prefix_block_sum[startBlock + 1];

        for (let i = endBlock * this.block_size; i <= right; i++) {
            sum += this.nums[i];
        }

        return sum;
    }
}
