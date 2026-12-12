class DataStream {
    private count: number;

    constructor(private readonly value: number, private readonly k: number) {
        this.count = 0;
    }

    consec(num: number): boolean {
        if (this.value === num) this.count++;
        else this.count = 0;

        return this.count >= this.k;
    }
}