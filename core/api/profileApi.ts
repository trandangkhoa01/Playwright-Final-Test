import { APIRequestContext } from '@playwright/test';

export class ProfileApi {
    constructor(private readonly request: APIRequestContext) {}

    async getProfile() {
        const response = await this.request.get('api/profile');

        if (!response.ok()) {
            throw new Error(`Get profile failed: ${response.status()}`);
        }

        return response.json();
    }

    async updateProfile(name: string) {
        const response = await this.request.patch('api/profile', {
            data: { name }
        });

        if (!response.ok()) {
            throw new Error(`Update profile failed: ${response.status()}`);
        }

        return response.json();
    }
}