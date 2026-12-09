class CombinationIterator {
    private readonly characters: string[];
    private readonly combination_length: number;

    private combination: number[];

    constructor(s: string, n: number) {
        this.characters = s.split('');
        this.combination_length = n;

        this.combination = Array.from(
            { length: this.combination_length },
            (_, i) => i
        );
    }

    next(): string {
        const curr: string = this.combination.map((v) => this.characters.at(v)).join("");

        const update_state = (c: number[], depth: number) => {
            if (c.length <= 0) return c;

            const last: number = c.pop()!;
            if (last + 1 >= this.characters.length - depth) {
                update_state(c, depth + 1);
                c.push((c.at(-1) ?? last) + 1);
            } else {
                c.push(last + 1);
            }

        }

        update_state(this.combination, 0);

        return curr;
    }

    hasNext(): boolean {
        return this.combination.at(-1)! < this.characters.length;
    }
}