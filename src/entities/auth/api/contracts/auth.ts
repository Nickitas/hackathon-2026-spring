import { apiClient } from '@/shared/api/http/instence-client'
import type { AuthParams, AuthResponse } from '../dto/auth'
import type { MeParams, MeResponse } from '../dto/me';
import type { LogoutParams } from '../dto/logout';

export const authApi = {
    login: ({
        password,
        username,
        signal
    }: AuthParams) => {
        return apiClient.request<AuthResponse>({
            path: 'login',
            body: {
                password,
                username,
            },
            method: 'POST',
            signal,
        });
    },

    me: ({ signal }: MeParams) => {
        return apiClient.request<MeResponse>({
            path: 'me',
            signal,
        });
    },

    logout: ({ signal }: LogoutParams) => {
        return apiClient.request({
            path: 'logout',
            signal,
        });
    }
}