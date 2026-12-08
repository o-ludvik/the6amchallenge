export const SITE_DOMAIN = '6am.oliverova-informatika.cz';
export const CONTACT_EMAIL = 'oliverkov@email.cz';
export const OPERATOR_NAME = 'DOPLNIT JMÉNO';
export const LEGAL_UPDATED = '8. prosince 2026';

export const GIFT = {
  iban: 'CZ8720700000000058255137',
  ibanDisplay: 'CZ87 2070 0000 0000 5825 5137',
  amountCzk: 20,
  message: 'DAR 6AM CHALLENGE', // SPAYD-safe: uppercase ASCII, no diacritics, ≤ 60 chars
};

const czk = new Intl.NumberFormat('cs-CZ', {
  style: 'currency',
  currency: 'CZK',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
/** "20 Kč" (with a non-breaking space, as Czech typography wants). */
export const formatCzk = (amount: number): string => czk.format(amount);
