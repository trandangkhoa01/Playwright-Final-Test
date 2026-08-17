import { APIRequestContext } from '@playwright/test';

export class CartApi {
    constructor(private readonly request: APIRequestContext) {}

    async addProductToCart(productId: string, name: string, price: number, emoji: string, quantity: number){
        const response = await this.request.put('api/cart', {
            data: { items: [{ productId, name, price, emoji, quantity }] }
        });

        if (!response.ok()) {
            throw new Error(`Add product to cart failed: ${response.status()}`);
        }

        return response.json();
    }

}     