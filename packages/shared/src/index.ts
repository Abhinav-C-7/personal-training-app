export const API_URL = "http://localhost:3000/api/v1";

export interface ApiResponse<T> {
    data: T;
    error?: string;
}
