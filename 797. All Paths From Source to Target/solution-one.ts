function allPathsSourceTarget(graph: number[][]): number[][] {
    const n = graph.length;
    const res: number[][] = [];

    const dfs = (node: number, dest: number, visited: boolean[], path: number[]): void => {
        if (node === dest) res.push([...path]);

        for (const next of graph[node]) {
            if (!visited[next]) {
                visited[next] = true;
                path.push(next);

                dfs(next, dest, visited, path)

                visited[next] = false;
                path.pop();
            }
        }
    };

    dfs(0, n - 1, new Array(n).fill(false), [0]);

    return res;
};