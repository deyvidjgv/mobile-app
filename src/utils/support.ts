/**
 * support.ts
 * General-purpose helper utilities shared across screens and components —
 * formatting, math and small pure functions kept out of UI code.
 */
import { CartLine } from "@/types";
import { DELIVERY_FEE, SERVICE_FEE_RATE, TAX_RATE } from "@/data/menu";

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function sumCartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
}

export function countCartItems(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export interface OrderTotals {
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  tax: number;
  total: number;
}

export function computeOrderTotals(lines: CartLine[]): OrderTotals {
  const subtotal = sumCartSubtotal(lines);
  const deliveryFee = lines.length > 0 ? DELIVERY_FEE : 0;
  const serviceFee = subtotal * SERVICE_FEE_RATE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + deliveryFee + serviceFee + tax;
  return { subtotal, deliveryFee, serviceFee, tax, total };
}

export function estimateDeliveryWindow(prepMinutesMax: number): string {
  const start = prepMinutesMax + 10;
  const end = prepMinutesMax + 20;
  return `${start}-${end} min`;
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : plural ?? `${singular}s`;
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}
