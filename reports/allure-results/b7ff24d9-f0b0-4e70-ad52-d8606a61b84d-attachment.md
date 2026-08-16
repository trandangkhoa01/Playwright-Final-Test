# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile-tests.spec.ts >> Profile Tests - Admin Role >> Customer - view profile
- Location: tests\profile-tests.spec.ts:26:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Tran Dang Khoa"
Received: "Dang Khoa"
```

```
Error: Update profile failed: 405
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]:
    - button "← Home" [ref=e6] [cursor=pointer]
    - heading "My Profile" [level=1] [ref=e7]
  - generic [ref=e8]:
    - generic [ref=e9]:
      - generic "Change Photo" [ref=e10] [cursor=pointer]:
        - generic [ref=e11]: 👤
        - generic [ref=e12]: 📷
      - paragraph [ref=e14]: JPG, PNG, GIF up to 5MB. Click to change.
    - generic [ref=e15]:
      - generic [ref=e16]: Username
      - textbox [ref=e17]: Danos
    - generic [ref=e18]:
      - generic [ref=e19]: Full Name
      - textbox "John Doe" [ref=e20]: Dang Khoa
    - button "Save Changes" [ref=e21] [cursor=pointer]
```

# Test source

```ts
  1  | import { APIRequestContext } from '@playwright/test';
  2  | 
  3  | export class ProfileApi {
  4  |     constructor(private readonly request: APIRequestContext) {}
  5  | 
  6  |     async getProfile() {
  7  |         const response = await this.request.get('/profile');
  8  | 
  9  |         if (!response.ok()) {
  10 |             throw new Error(`Get profile failed: ${response.status()}`);
  11 |         }
  12 | 
  13 |         return response.json();
  14 |     }
  15 | 
  16 |     async updateProfile(name: string) {
  17 |         const response = await this.request.patch('/profile', {
  18 |             data: { name }
  19 |         });
  20 | 
  21 |         if (!response.ok()) {
> 22 |             throw new Error(`Update profile failed: ${response.status()}`);
     |                   ^ Error: Update profile failed: 405
  23 |         }
  24 | 
  25 |         return response.json();
  26 |     }
  27 | }
```