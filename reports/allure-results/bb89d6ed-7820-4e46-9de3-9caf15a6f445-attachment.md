# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout-tests.spec.ts >> Checkout Page Tests >> Customer - Verify checkout successfully with valid receiver information
- Location: tests\checkout-tests.spec.ts:30:9

# Error details

```
Error: Add product to cart failed: 400
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - button "← Continue Shopping" [ref=e6] [cursor=pointer]
      - generic [ref=e7]:
        - generic [ref=e8]: 🛍️
        - generic [ref=e9]: ShopVN
  - main [ref=e10]:
    - heading "Your Cart (0)" [level=1] [ref=e11]
    - generic [ref=e12]:
      - generic [ref=e13]: 🛒
      - paragraph [ref=e14]: Your cart is empty
      - button "Shop Now" [ref=e15] [cursor=pointer]
```

# Test source

```ts
  1  | import { APIRequestContext } from '@playwright/test';
  2  | 
  3  | export class CartApi {
  4  |     constructor(private readonly request: APIRequestContext) {}
  5  | 
  6  |     async addProductToCart(productId: string, productName: string, productPrice : number, productEmoji : string, quantity: number){
  7  |         const product = { productId, productName, productPrice, productEmoji, quantity };
  8  |         const response = await this.request.put('api/cart', {
  9  |             data : product
  10 |         });
  11 | 
  12 |         if (!response.ok()) {
> 13 |             throw new Error(`Add product to cart failed: ${response.status()}`);
     |                   ^ Error: Add product to cart failed: 400
  14 |         }
  15 | 
  16 |         return response.json();
  17 |     }
  18 | 
  19 | }     
```