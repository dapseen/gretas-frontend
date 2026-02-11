const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

/** Laravel-style 422 validation error response */
export interface ValidationError {
  message: string
  errors: Record<string, string[]>
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public validation?: ValidationError
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  headers?: Record<string, string>
}

export async function api<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { method = 'GET', body, headers = {} } = options

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...headers,
    },
  }

  if (body) {
    config.body = JSON.stringify(body)
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

  if (!response.ok) {
    const data = await response.json().catch(() => ({ message: 'An error occurred' }))
    if (response.status === 422 && data.errors) {
      throw new ApiError(
        data.message || 'Validation failed',
        response.status,
        { message: data.message ?? '', errors: data.errors }
      )
    }
    throw new ApiError(data.message || `HTTP ${response.status}`, response.status)
  }

  return response.json()
}

// Donation API
export interface CreateCheckoutRequest {
  amount: number
  currency?: string
  donationType: 'one_time' | 'recurring'
  donorName: string
  donorEmail: string
}

export interface CheckoutResponse {
  checkoutUrl: string
  sessionId: string
}

export const donationApi = {
  createCheckout: (data: CreateCheckoutRequest) =>
    api<CheckoutResponse>('/donations/checkout', { method: 'POST', body: data }),
}

// Contact API
export interface ContactRequest {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactResponse {
  success: boolean
  message?: string
}

export const contactApi = {
  submit: (data: ContactRequest) =>
    api<ContactResponse>('/contact', { method: 'POST', body: data }),
}

// Posts API
export type PostCategory = 'project' | 'blog' | 'success_story'

export interface PostListItem {
  id: number
  title: string
  slug: string
  category: PostCategory
  excerpt: string | null
  coverImage: string | null
  publishedAt: string
}

export interface Post extends PostListItem {
  body: string
}

export interface PostCategoryItem {
  value: PostCategory
  label: string
}

export const postsApi = {
  list: (category?: PostCategory) =>
    api<PostListItem[]>(category ? `/posts?category=${category}` : '/posts'),
  get: (slug: string) => api<Post>(`/posts/${slug}`),
  categories: () => api<PostCategoryItem[]>('/posts/categories'),
}
