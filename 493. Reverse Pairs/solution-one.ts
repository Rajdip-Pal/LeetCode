function reversePairs(nums: number[]): number {
    let count_pairs: number = 0;

    const merge = (left: number[], right: number[]): number[] => {
        let j = 0;

        // Count cross-half reverse pairs
        for (let i = 0; i < left.length; i++) {
            while (j < right.length && left[i] > 2 * right[j]) {
                j++;
            }
            count_pairs += j;
        }

        // Merge the two sorted halves
        const merged: number[] = [];
        let i = 0, k = 0;

        while (i < left.length && k < right.length) {
            if (left[i] <= right[k]) {
                merged.push(left[i++]);
            } else {
                merged.push(right[k++]);
            }
        }

        while (i < left.length) merged.push(left[i++]);
        while (k < right.length) merged.push(right[k++]);

        return merged;
    };

    const merge_sort = (arr: number[]): number[] => {
        if (arr.length <= 1) return arr;

        const mid = arr.length >> 1;

        const left = merge_sort(arr.slice(0, mid));
        const right = merge_sort(arr.slice(mid));

        return merge(left, right);
    };

    merge_sort(nums);
    return count_pairs;
}