export const SITE_DOMAIN = '6am.oliverova-informatika.cz';
export const CONTACT_EMAIL = 'hello@6amchallenge.example';

export const PRICE_CUSTOM_SCHEDULE_EUR = 1;
export const PRICE_STREAK_FREEZE_EUR = 1;

const eur = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
});
export const formatPrice = (amount: number): string => eur.format(amount);
