'use client';

import { useSyncExternalStore } from 'react';

export const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'SGD', 'JPY'];

export function getCurrency() {
  if (typeof document === 'undefined') return 'INR';
  return document.cookie.match(/(?:^|; )currency=([A-Z]{3})/)?.[1] ?? 'INR';
}

export const SYMBOLS: Record<string, string> = {
  INR: '₹', USD: '$', EUR: '€', GBP: '£', AED: 'د.إ', SGD: 'S$', JPY: '¥',
};

export function money(value: number, code = getCurrency()) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: code })
    .formatToParts(value)
    .map((p) => (p.type === 'currency' ? SYMBOLS[code] : p.value))
    .join('');
}

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

export function setCurrency(code: string) {
  document.cookie = `currency=${code}; path=/; max-age=31536000`;
  // Reload so the charts redraw with the new sign
  window.location.reload();
}

export function useCurrency() {
  return useSyncExternalStore(subscribe, getCurrency, () => 'INR');
}

export function Money({ value }: { value: number }) {
  return <>{money(value, useCurrency())}</>;
}
