import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { formatDistanceToNow, format } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'GBP') {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)
}

export function formatDate(date: string) {
  return format(new Date(date), 'dd MMM yyyy')
}

export function timeAgo(date: string) {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function getAvatarUrl(name: string | null, id: string) {
  if (!name) return `https://ui-avatars.com/api/?name=${id}&background=0ea5e9&color=fff`
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0ea5e9&color=fff`
}

export function truncate(str: string, length: number) {
  return str.length > length ? str.slice(0, length) + '...' : str
}

export function formatBudget(min: number | null, max: number | null, type: 'fixed' | 'hourly') {
  if (!min && !max) return 'Budget not specified'
  if (min && max) {
    const suffix = type === 'hourly' ? '/hr' : ''
    return `${formatCurrency(min)}–${formatCurrency(max)}${suffix}`
  }
  if (max) return `Up to ${formatCurrency(max)}${type === 'hourly' ? '/hr' : ''}`
  if (min) return `From ${formatCurrency(min)}${type === 'hourly' ? '/hr' : ''}`
  return ''
}

export const EXPERIENCE_LABELS: Record<string, string> = {
  entry: 'Entry Level',
  intermediate: 'Intermediate',
  expert: 'Expert',
}

export const AVAILABILITY_LABELS: Record<string, string> = {
  available: 'Available',
  busy: 'Busy',
  unavailable: 'Unavailable',
}

export const AVAILABILITY_COLORS: Record<string, string> = {
  available: 'bg-green-100 text-green-700',
  busy: 'bg-yellow-100 text-yellow-700',
  unavailable: 'bg-red-100 text-red-700',
}

export const STATUS_COLORS: Record<string, string> = {
  open: 'bg-green-100 text-green-700',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-gray-100 text-gray-700',
  cancelled: 'bg-red-100 text-red-700',
  paused: 'bg-yellow-100 text-yellow-700',
  pending: 'bg-yellow-100 text-yellow-700',
  shortlisted: 'bg-blue-100 text-blue-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
  withdrawn: 'bg-gray-100 text-gray-700',
}
