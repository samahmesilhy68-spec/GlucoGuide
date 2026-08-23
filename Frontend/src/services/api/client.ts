import axios, { type AxiosInstance, AxiosError } from 'axios';

/**
 * Base URL for the GlucoGuide FastAPI backend.
 * Uses VITE_API_URL from .env with fallback to Railway production URL.
 */
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://glucoguide-production.up.railway.app';

/** Shared axios instance for all backend calls. */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 0,
  headers: { 'Content-Type': 'application/json' },
});

/** Normalize any thrown axios/network error into a readable string. */
export function toErrorMessage(err: unknown): string {
  if (err instanceof AxiosError) {
    const data = err.response?.data as { detail?: string; message?: string } | undefined;
    const detail = data?.detail ?? data?.message;
    if (detail) return typeof detail === 'string' ? detail : JSON.stringify(detail);
    if (err.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
    if (err.code === 'ERR_NETWORK') return 'Cannot reach the prediction service. Check that the backend is running.';
    return `Request failed (${err.response?.status ?? 'unknown'})`;
  }
  return err instanceof Error ? err.message : String(err);
}