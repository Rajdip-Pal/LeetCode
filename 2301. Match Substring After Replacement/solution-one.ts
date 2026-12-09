function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
    const m = s.length, n = sub.length;

    const mp: Map<string, Set<string>> = new Map();
    for (const p of mappings) {
        if (!mp.has(p[0])) mp.set(p[0], new Set());
        mp.get(p[0])!.add(p[1]);
    }

    for (let i = 0; i < m - n + 1; i++)
        for (let j = 0; j < n; j++) {
            if (s[i + j] !== sub[j] && !mp.get(sub[j])?.has(s[i + j])) break;
            if (j === n - 1) return true;
        }

    return false;
};