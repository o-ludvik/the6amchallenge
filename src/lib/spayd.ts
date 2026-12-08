// SPAYD ("QR Platba") string builder: https://qr-platba.cz/pro-vyvojare/specifikace-formatu/

/** IBAN mod-97 check (ISO 13616). */
export function isValidIban(iban: string): boolean {
  const s = iban.replace(/\s+/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
  const digits = (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, (c) =>
    String(c.charCodeAt(0) - 55),
  );
  let rem = 0;
  for (const ch of digits) rem = (rem * 10 + Number(ch)) % 97;
  return rem === 1;
}

/** Uppercase ASCII without diacritics, max 60 chars (safe for every bank app). */
export const spaydMessage = (msg: string): string =>
  msg
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^\x20-\x7E]/g, '')
    .slice(0, 60);

/** '*' separates fields, so it must be percent-encoded inside values. */
const esc = (v: string): string => v.replace(/\*/g, '%2A');

export interface SpaydInput {
  iban: string;
  amount: number;
  currency?: string;
  message?: string;
}

export function buildSpayd({ iban, amount, currency = 'CZK', message }: SpaydInput): string {
  const acc = iban.replace(/\s+/g, '').toUpperCase();
  if (!isValidIban(acc)) throw new Error(`Invalid IBAN: ${iban}`);
  const parts = ['SPD', '1.0', `ACC:${esc(acc)}`, `AM:${amount.toFixed(2)}`, `CC:${esc(currency)}`];
  if (message) parts.push(`MSG:${esc(spaydMessage(message))}`);
  return parts.join('*');
}
