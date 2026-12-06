function isqrt(n: number): number {
    if (n < 0) throw new Error("Negative input");
    if (n < 2) return n;

    let low = 1;
    let high = Math.floor(n / 2);
    let ans = 1;

    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);

        if (mid <= Math.floor(n / mid)) {
            ans = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return ans;
}

function closestDivisors(num: number): number[] {
    const find_pair = (n: number): [number, number] => {
        const __sqrt = isqrt(n);

        for (let i = __sqrt; i > 0; i--)
            if (n % i === 0) return [i, n / i];

        return [1, n];
    }

    const diff = (pair: [number, number]) => Math.abs(pair[0] - pair[1]);

    const pair_a = find_pair(num + 1);
    const pair_b = find_pair(num + 2);

    if (diff(pair_a) > diff(pair_b)) return pair_b;
    return pair_a;
};