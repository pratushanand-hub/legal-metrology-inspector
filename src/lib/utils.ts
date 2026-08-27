import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { InspectionStatus, RuleSeverity } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrencyINR(amount: number | string): string {
  if (typeof amount === 'string') {
    const num = parseFloat(amount.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return amount;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(num);
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
}

export function formatDate(dateString: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  } catch {
    return dateString;
  }
}

export function getStatusBadgeInfo(status: InspectionStatus) {
  switch (status) {
    case 'COMPLIANT':
      return {
        label: 'Compliant',
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-300',
        dot: 'bg-emerald-500',
        color: '#10B981'
      };
    case 'NEEDS_REVIEW':
      return {
        label: 'Needs Review',
        bg: 'bg-amber-50 text-amber-700 border-amber-300',
        dot: 'bg-amber-500',
        color: '#F59E0B'
      };
    case 'NON_COMPLIANT':
      return {
        label: 'Non-Compliant',
        bg: 'bg-rose-50 text-rose-700 border-rose-300',
        dot: 'bg-rose-500',
        color: '#EF4444'
      };
    default:
      return {
        label: 'Unknown',
        bg: 'bg-slate-100 text-slate-700 border-slate-300',
        dot: 'bg-slate-400',
        color: '#64748B'
      };
  }
}

export function getSeverityBadgeInfo(severity: RuleSeverity) {
  switch (severity) {
    case 'CRITICAL':
      return {
        label: 'CRITICAL',
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-300 font-semibold',
        borderClass: 'border-l-4 border-l-rose-500',
        iconColor: 'text-rose-600'
      };
    case 'WARNING':
      return {
        label: 'WARNING',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-300 font-semibold',
        borderClass: 'border-l-4 border-l-amber-500',
        iconColor: 'text-amber-600'
      };
    case 'INFO':
      return {
        label: 'INFO',
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
        borderClass: 'border-l-4 border-l-blue-400',
        iconColor: 'text-blue-600'
      };
    case 'PASS':
      return {
        label: 'PASS',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        borderClass: 'border-l-4 border-l-emerald-500',
        iconColor: 'text-emerald-600'
      };
  }
}
