class DSU {
    private parent: number[];
    private rank: number[];

    constructor(n: number) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = Array(n).fill(0);
    }

    find(x: number): number {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }

        return this.parent[x];
    }

    union(a: number, b: number): boolean {
        let ra = this.find(a);
        let rb = this.find(b);

        if (ra === rb) return false;

        if (this.rank[ra] < this.rank[rb]) {
            [ra, rb] = [rb, ra];
        }

        this.parent[rb] = ra;

        if (this.rank[ra] === this.rank[rb]) {
            this.rank[ra]++;
        }

        return true;
    }

    connected(a: number, b: number): boolean {
        return this.find(a) === this.find(b);
    }
}

function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    const n = s.length;
    const dsu = new DSU(n);

    for (const [u, v] of pairs) {
        dsu.union(u, v);
    }

    const groups: Record<number, string[]> = {};

    for (let i = 0; i < n; i++) {
        const root = dsu.find(i);

        if (!groups[root]) groups[root] = [];
        groups[root].push(s[i]);
    }

    for (const root in groups) {
        groups[root].sort((a, b) => b.localeCompare(a));
    }

    const result: string[] = [];

    for (let i = 0; i < n; i++) {
        const root = dsu.find(i);
        result.push(groups[root].pop()!);
    }

    return result.join('');
}