import { ADDONS, PACKAGES } from '../data/catalog';

export function calculateEstimate(
  packageId: string,
  guestCount: number,
  addonIds: string[]
): number {
  const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[1];
  const addonsTotal = addonIds.reduce((sum, id) => {
    const addon = ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);
  return pkg.basePrice + pkg.pricePerGuest * guestCount + addonsTotal;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateBookingReference(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SIP-2026-${rand}`;
}
