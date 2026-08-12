import { test as baseTest } from '@playwright/test';
import { PageFixtures, pageFixtures } from './page.fixtures';

const test = baseTest.extend<PageFixtures>({
    ...pageFixtures,
});

export default test;
export const expect = test.expect;
