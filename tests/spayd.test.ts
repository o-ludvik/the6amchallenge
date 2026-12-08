import { describe, expect, it } from 'vitest';
import { buildSpayd, isValidIban, spaydMessage } from '../src/lib/spayd';
import { GIFT } from '../src/content/config';

describe('SPAYD', () => {
  it('builds the exact gift string from config', () => {
    expect(buildSpayd({ iban: GIFT.iban, amount: GIFT.amountCzk, message: GIFT.message })).toBe(
      'SPD*1.0*ACC:CZ8720700000000058255137*AM:20.00*CC:CZK*MSG:DAR 6AM CHALLENGE',
    );
  });

  it('config IBAN is valid and the display form matches it', () => {
    expect(isValidIban(GIFT.iban)).toBe(true);
    expect(GIFT.ibanDisplay.replace(/\s/g, '')).toBe(GIFT.iban);
    expect(spaydMessage(GIFT.message)).toBe(GIFT.message);
  });

  it('rejects a mistyped IBAN', () => {
    expect(isValidIban('CZ8720700000000058255138')).toBe(false);
    expect(() => buildSpayd({ iban: 'CZ00 1234', amount: 1 })).toThrow();
  });

  it('escapes * and forces uppercase ASCII in the message', () => {
    const s = buildSpayd({ iban: GIFT.iban, amount: 5.5, message: 'Díky * Řehoř 🎉' });
    expect(s).toContain('AM:5.50');
    expect(s.endsWith('MSG:DIKY %2A REHOR ')).toBe(true);
  });

  it('caps the message at 60 characters', () => {
    expect(spaydMessage('x'.repeat(80))).toHaveLength(60);
  });
});
