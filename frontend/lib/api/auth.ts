import { apiFetch } from './client'
import type { AuthResponse, User } from '@/lib/types'

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  firstName: string
  lastName: string
  email: string
  password: string
  phone?: string
  address?: string
}

export interface UpdateProfileDto {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  address?: string
}

export async function login(dto: LoginDto): Promise<AuthResponse> {
  const res = await apiFetch<{ user: User; token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(dto),
    cache: 'no-store',
  })
  return { token: res.token, user: res.user }
}

export async function register(dto: RegisterDto): Promise<AuthResponse> {
  const res = await apiFetch<{ user: User; token: string }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(dto),
    cache: 'no-store',
  })
  return { token: res.token, user: res.user }
}

export async function getProfile(token: string): Promise<User> {
  const res = await apiFetch<{ user: User }>('/auth/profile', {
    token,
    cache: 'no-store',
  })
  return res.user
}

export async function updateProfile(token: string, dto: UpdateProfileDto): Promise<User> {
  const res = await apiFetch<{ user: User }>('/auth/profile', {
    method: 'PATCH',
    token,
    body: JSON.stringify(dto),
    cache: 'no-store',
  })
  return res.user
}
