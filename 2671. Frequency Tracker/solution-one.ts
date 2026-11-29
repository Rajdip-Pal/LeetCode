class FrequencyTracker {

    freq: Map<number, number>;
    with_freq: Map<number, number>;

    constructor() {
        this.freq = new Map();
        this.with_freq = new Map();
    }

    add(number: number): void {
        const curr = this.freq.get(number);
        const next = (curr ?? 0) + 1;

        this.freq.set(number, next);

        if (curr) {
            const elements = this.with_freq.get(curr)!;
            if (elements - 1 === 0) this.with_freq.delete(curr);
            else this.with_freq.set(curr, elements - 1);
        }

        this.with_freq.set(next, (this.with_freq.get(next) ?? 0) + 1);
    }

    deleteOne(number: number): void {
        const curr = this.freq.get(number);
        if (!curr) return;

        const next = curr - 1;

        if (next) this.freq.set(number, next);
        else this.freq.delete(number)

        const elements = this.with_freq.get(curr)!;
        if (elements - 1 === 0) this.with_freq.delete(curr);
        else this.with_freq.set(curr, elements - 1);

        if (next)
            this.with_freq.set(next, (this.with_freq.get(next) ?? 0) + 1);
    }

    hasFrequency(frequency: number): boolean {
        return this.with_freq.has(frequency);
    }
}