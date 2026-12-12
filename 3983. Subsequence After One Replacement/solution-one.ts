function canMakeSubsequence(source: string, target: string): boolean {
    const n = source.length, m = target.length;

    if (n > m) return false;

    const pre: number[] = new Array(n);
    let prefix = -1;
    for (let j = 0; j < m; j++)
        if (source[prefix + 1] === target[j]) pre[++prefix] = j;

    while (prefix < n) pre[++prefix] = m;

    let suffix = n;
    const suff: number[] = new Array(n);
    for (let j = m - 1; j >= 0; j--)
        if (source[suffix - 1] === target[j]) suff[--suffix] = j;

    while (suffix >= 0) suff[--suffix] = -1;

    console.log(pre, suff)

    for (let i = 0; i < n; i++) {
        if (suff[i + 1] - pre[i] > 1) return true;
    }

    return false;
}; 