class KthLargest {
    private readonly stack: number[];

    constructor(
        private readonly k: number,
        nums: number[]
    ) {
        this.stack = nums.sort((a, b) => a - b);
    }

    add(v: number): number {
        let left = 0;
        let right = this.stack.length;

        while (left < right) {
            const mid = left + ((right - left) >> 1);

            if (this.stack[mid] <= v)
                left = mid + 1;
            else
                right = mid;
        }

        this.stack.splice(left, 0, v);

        return this.stack.at(-this.k)!;
    }
}