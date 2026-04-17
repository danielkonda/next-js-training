import type { Product } from "./Product";

export class cartItem {
    constructor(public product: Product, public quantity: number) {}
}