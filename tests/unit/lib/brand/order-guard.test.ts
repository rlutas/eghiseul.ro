import { describe, expect, it } from 'vitest';
import { isOrderPathBlockedOnHost } from '@/lib/brand/order-guard';

describe('isOrderPathBlockedOnHost', () => {
  it('serviciile oprite sunt blocate pe orice host, inclusiv eghiseul', () => {
    for (const host of ['eghiseul.ro', 'documentero.ro', 'cazierfiscal.com', null]) {
      expect(isOrderPathBlockedOnHost(host, '/comanda/cazier-fiscal/')).toBe(true);
      expect(isOrderPathBlockedOnHost(host, '/comanda/cazier-judiciar-persoana-fizica/')).toBe(true);
      expect(isOrderPathBlockedOnHost(host, '/comanda/certificat-nastere')).toBe(true);
      expect(isOrderPathBlockedOnHost(host, '/comanda/certificat-celibat/')).toBe(true);
    }
  });

  it('serviciile active rămân pe brandul lor', () => {
    expect(isOrderPathBlockedOnHost('certificat-constatator-express.ro', '/comanda/certificat-constatator/')).toBe(false);
    expect(isOrderPathBlockedOnHost('cazierfiscal.com', '/comanda/certificat-constatator/')).toBe(true);
    expect(isOrderPathBlockedOnHost('documentero.ro', '/comanda/certificat-constatator/')).toBe(true);
  });

  it('eghiseul vinde restul; host necunoscut = eghiseul', () => {
    expect(isOrderPathBlockedOnHost('eghiseul.ro', '/comanda/certificat-constatator/')).toBe(false);
    expect(isOrderPathBlockedOnHost('eghiseul.ro', '/comanda/extras-carte-funciara/')).toBe(false);
    expect(isOrderPathBlockedOnHost('localhost:3000', '/comanda/orice/')).toBe(false);
  });

  it('plata, statusul și succesul nu sunt servicii', () => {
    expect(isOrderPathBlockedOnHost('cazierfiscal.com', '/comanda/checkout/abc-123/')).toBe(false);
    expect(isOrderPathBlockedOnHost('cazierfiscal.com', '/comanda/status/')).toBe(false);
    expect(isOrderPathBlockedOnHost('cazierfiscal.com', '/comanda/success/abc/')).toBe(false);
    expect(isOrderPathBlockedOnHost('cazierfiscal.com', '/comanda/')).toBe(false);
  });
});
