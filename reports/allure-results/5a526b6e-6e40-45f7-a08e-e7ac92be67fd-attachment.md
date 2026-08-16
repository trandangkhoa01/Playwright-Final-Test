# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile-tests.spec.ts >> Profile Tests - Admin Role >> Customer - view profile
- Location: tests\profile-tests.spec.ts:31:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Tran Dang Khoa"
Received: "Dang Khoa"
```

```
Error: "context" and "page" fixtures are not supported in "afterAll" since they are created on a per-test basis.
If you would like to reuse a single page between tests, create context manually with browser.newContext(). See https://aka.ms/playwright/reuse-page for details.
If you would like to configure your page before each test, do that in beforeEach hook instead.
```