
class MajorityChecker {
    private arr: number[];
    private positions: Map<number, number[]>;

    constructor(arr: number[]) {
        this.arr = arr;
        this.positions = new Map();

        for (let i = 0; i < arr.length; i++) {
            if (!this.positions.has(arr[i])) {
                this.positions.set(arr[i], []);
            }

            this.positions.get(arr[i])!.push(i);
        }
    }

    private lowerBound(nums: number[], target: number): number {
        let l = 0, r = nums.length;

        while (l < r) {
            const mid = l + Math.floor((r - l) / 2);

            if (nums[mid] < target) l = mid + 1;
            else r = mid;
        }

        return l;
    }

    query(left: number, right: number, threshold: number): number {
        const attempts = 20;

        for (let i = 0; i < attempts; i++) {
            const index = left + Math.floor(
                Math.random() * (right - left + 1)
            );

            const candidate = this.arr[index];
            const indices = this.positions.get(candidate)!;

            const start = this.lowerBound(indices, left);
            const end = this.lowerBound(indices, right + 1);

            if (end - start >= threshold) {
                return candidate;
            }
        }

        return -1;
    }
}
