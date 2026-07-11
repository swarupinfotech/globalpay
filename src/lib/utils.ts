import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'INR'): string {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  });
  return formatter.format(amount);
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function generateReferenceId(prefix: string = 'TXN'): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    SUCCESS: 'text-emerald-600 bg-emerald-50',
    COMPLETED: 'text-emerald-600 bg-emerald-50',
    PENDING: 'text-amber-600 bg-amber-50',
    PROCESSING: 'text-blue-600 bg-blue-50',
    FAILED: 'text-red-600 bg-red-50',
    REFUNDED: 'text-purple-600 bg-purple-50',
    CANCELLED: 'text-gray-600 bg-gray-50',
    DISPUTED: 'text-orange-600 bg-orange-50',
    INITIATED: 'text-sky-600 bg-sky-50',
  };
  return colors[status] || 'text-gray-600 bg-gray-50';
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
}

export function maskCardNumber(number: string): string {
  const cleaned = number.replace(/\D/g, '');
  return cleaned.replace(/(\d{4})\d+(\d{4})$/, '**** **** **** $2');
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone: string): boolean {
  return /^\+?[1-9]\d{1,14}$/.test(phone);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
