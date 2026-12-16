export interface CartItem {
    productId: number;
    productQuantity: number;
    productPriceCents: number;
}

export class Cart {
    readonly owner: string;  // set once, can never change
    private items: CartItem[] = [];  // only this class can touch it

    constructor(owner: string) {
        this.owner = owner;
    }

    addItem (item: CartItem): void {
        this.items.push(item);
    }

    subTotalCents(): number {
        let total: number = 0;
        for (const item of this.items){
            total += item.productPriceCents * item.productQuantity;
        }
        return total;
    }

    itemCount(): number {
        let totalCount: number = 0;
        for (const item of this.items){
            totalCount += item.productQuantity;
        }
        return totalCount;
    }

}
