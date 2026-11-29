class _Node {
    val: number
    neighbors: _Node[]

    constructor(val?: number, neighbors?: _Node[]) {
        this.val = (val === undefined ? 0 : val)
        this.neighbors = (neighbors === undefined ? [] : neighbors)
    }
}

function cloneGraph(node: _Node | null, visited: Map<number, _Node> = new Map()): _Node | null {
    if (!node) return null;

    const new_node = new _Node(node.val);
    visited.set(node.val, new_node);

    for (const neigh of node.neighbors) {
        new_node.neighbors.push(visited.get(neigh.val) ?? cloneGraph(neigh, visited)!);
    }

    return new_node;
};