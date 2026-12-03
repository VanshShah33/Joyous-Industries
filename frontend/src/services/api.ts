import axios, { type AxiosInstance } from 'axios';
import { companyConfig } from '@/config/companyConfig';
import type {
  ApiNormalizedError,
  GalleryItem,
  InquiryPayload,
  Product,
} from '@/types';

/**
 * Centralized HTTP client for integrating the public website with the existing
 * NestJS Company Management System backend.
 *
 * Uses HTTP-only cookie credentials (`withCredentials: true`) and supports
 * configurable base URL via `VITE_API_BASE_URL`.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: companyConfig.integrations.apiBaseUrl,
  withCredentials: true,
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
});

export function normalizeApiError(error: unknown): ApiNormalizedError {
  if (axios.isCancel(error)) {
    return {
      status: null,
      code: 'ABORTED',
      message: 'Request was cancelled.',
    };
  }

  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return {
        status: null,
        code: 'NETWORK_ERROR',
        message:
          'Unable to reach the backend service. Please verify your connection or use an alternate contact channel.',
      };
    }

    const status = error.response.status;
    const responseData = error.response.data as
      | { message?: string | string[]; errors?: Record<string, string> }
      | undefined;

    const rawMessage = Array.isArray(responseData?.message)
      ? responseData?.message.join('. ')
      : responseData?.message;

    if (status === 404) {
      return {
        status,
        code: 'NOT_FOUND',
        message:
          rawMessage ||
          'The requested API endpoint is not currently configured on the backend server.',
      };
    }

    if (status === 400 || status === 422) {
      return {
        status,
        code: 'VALIDATION_ERROR',
        message: rawMessage || 'Please verify all submitted fields and try again.',
        fieldErrors: responseData?.errors,
      };
    }

    if (status === 429) {
      return {
        status,
        code: 'RATE_LIMITED',
        message:
          rawMessage || 'Too many submissions received. Please wait briefly before retrying.',
      };
    }

    return {
      status,
      code: 'SERVER_ERROR',
      message:
        rawMessage ||
        'The server encountered an error while processing your request. Please try again later.',
    };
  }

  return {
    status: null,
    code: 'SERVER_ERROR',
    message: 'An unexpected error occurred. Please try again.',
  };
}

export interface InquirySubmitResponse {
  success: boolean;
  inquiryId?: string;
  referenceNumber?: string;
  message?: string;
}

/**
 * Expected NestJS Endpoint: POST /api/website/inquiries
 * Submits public website inquiries directly into the Company Management System.
 */
export async function submitWebsiteInquiry(
  payload: InquiryPayload,
  signal?: AbortSignal,
): Promise<InquirySubmitResponse> {
  const response = await apiClient.post<InquirySubmitResponse>(
    '/api/website/inquiries',
    payload,
    { signal },
  );
  return response.data;
}

/**
 * Expected NestJS Endpoint: GET /api/website/products
 * Fetches published public catalog entries when backed by the CMS API.
 */
export async function fetchWebsiteProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await apiClient.get<Product[]>('/api/website/products', { signal });
  return response.data;
}

/**
 * Expected NestJS Endpoint: GET /api/website/products/:slug
 */
export async function fetchWebsiteProductBySlug(
  slug: string,
  signal?: AbortSignal,
): Promise<Product> {
  const response = await apiClient.get<Product>(
    `/api/website/products/${encodeURIComponent(slug)}`,
    { signal },
  );
  return response.data;
}

/**
 * Expected NestJS Endpoint: GET /api/website/gallery
 */
export async function fetchWebsiteGallery(signal?: AbortSignal): Promise<GalleryItem[]> {
  const response = await apiClient.get<GalleryItem[]>('/api/website/gallery', { signal });
  return response.data;
}
