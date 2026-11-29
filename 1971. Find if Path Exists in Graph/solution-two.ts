
function validPath(n: number, edges: number[][], source: number, destination: number): boolean {
    const graph: Record<number, number[]> = {};

    for (const [u, v] of edges) {
        if (!graph[u]) graph[u] = [];
        if (!graph[v]) graph[v] = [];

        graph[u].push(v);
        graph[v].push(u);
    }

    const visited: boolean[] = new Array(n).fill(false);
    let q: number[] = [source];

    visited[source] = true;

    while (q.length) {
        let next: number[] = [];

        for (const node of q) {
            if (node === destination) return true;

            for (const neigh of graph[node] ?? [])
                if (!visited[neigh]) {
                    visited[neigh] = true;
                    next.push(neigh);
                }
        }

        q = next;
    }

    return false;
};