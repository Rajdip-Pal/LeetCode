function findCenter(edges: number[][]): number {
    const indegree: Record<number, number> = {};

    for (const [u, v] of edges) {
        if (!indegree[u]) indegree[u] = 0;
        indegree[u]++;

        if (!indegree[v]) indegree[v] = 0;
        indegree[v]++;
    }

    return Object.entries(indegree).reduce((max, [node, degree]) => max === -1 || degree > indegree[max] ? max = Number(node) : max, 0);
};