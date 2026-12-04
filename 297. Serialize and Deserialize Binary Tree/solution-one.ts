class TreeNode {
    val: number
    left: TreeNode | null
    right: TreeNode | null
    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.left = (left === undefined ? null : left)
        this.right = (right === undefined ? null : right)
    }
}


/*
 * Encodes a tree to a single string.
 */
function serialize(root: TreeNode | null): string {
    const res: string[] = [];

    const dfs = (root: TreeNode | null) => {
        if (!root) {
            res.push("null");
            return;
        }

        res.push(String(root.val));
        dfs(root.left);
        dfs(root.right);
    }

    dfs(root);

    return res.join(",");
};

/*
 * Decodes your encoded data to tree.
 */
function deserialize(data: string): TreeNode | null {
    const arr = data.split(',').reverse();

    const dfs = (): TreeNode | null => {
        const val = arr.pop();

        if (!val || val === "null") return null;

        const node = new TreeNode(Number(val));
        node.left = dfs();
        node.right = dfs();

        return node;
    }

    return dfs();
};