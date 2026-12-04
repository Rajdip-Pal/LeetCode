function firstMatchingIndex(s: string): number {
    const n = s.length;

    for (let i = 0; i < Math.ceil(n / 2); i++)
        if (s.charAt(i) === s.charAt(n - i - 1)) return i;

    return -1;
};