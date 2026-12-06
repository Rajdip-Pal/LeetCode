class DSU {
    private parent: number[];
    private rank: number[];
    private _components: number;

    constructor(n: number) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = Array(n).fill(0);
        this._components = n;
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

        this._components -= 1;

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

    public get components(): number {
        return this._components;
    }

}

function minCost(n: number, edges: number[][], k: number): number {
    const dsu = new DSU(n);

    edges.sort((a, b) => a[2] - b[2]);

    let res: number = 0;

    let i: number = 0;
    while (i < edges.length && dsu.components > k) {
        res = Math.max(res, edges[i][2]);
        dsu.union(edges[i][0], edges[i][1]);
        i++;
    }

    return res;
};