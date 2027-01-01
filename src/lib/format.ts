import { brand } from "@/data/brand";

export function formatPrice(amount: number): string {
  return `${brand.currencySymbol}${amount.toLocaleString("en-NG")}`;
}
