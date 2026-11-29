function canVisitAllRooms(rooms: number[][]): boolean {
    const n = rooms.length;
    const visited: boolean[] = new Array(n).fill(false);

    let q: number[] = [0];
    visited[0] = true;

    while (q.length > 0) {
        const next: number[] = [];

        for (const node of q) {
            for (const neigh of rooms[node]) {
                if (visited[neigh]) continue;
                visited[neigh] = true;
                next.push(neigh);
            }
        }

        q = next;
    }

    return visited.every((v) => v === true);
};