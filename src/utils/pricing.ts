import { BookingAddon, PackageTier } from '../types/booking';

export function calculateEstimateNgn(
  pkg: PackageTier,
  guestCount: number,
  addons: BookingAddon[],
  selectedAddonIds: string[]
): number {
  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = addons.find((a) => a.id === id);
    return sum + (addon ? addon.priceNgn : 0);
  }, 0);
  return pkg.basePriceNgn + pkg.pricePerGuestNgn * guestCount + addonsTotal;
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateBookingReference(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SIP-NG-${rand}`;
}
