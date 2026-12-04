class Cashier {
    private customer_count: number = 0;
    private products: Record<number, number> = {};

    constructor(private n: number, private discount: number, products: number[], prices: number[]) {
        products.forEach((v, i) => this.products[products[i]] = prices[i]);
    }

    private apply_discount(amount: number): number {
        return amount * (100 - this.discount) / 100;
    }

    getBill(product: number[], amount: number[]): number {
        this.customer_count += 1;

        let bill = 0;
        for (let i = 0; i < product.length; i++)
            bill += this.products[product[i]] * amount[i];

        return this.customer_count % this.n === 0 ? this.apply_discount(bill) : bill;
    }
}