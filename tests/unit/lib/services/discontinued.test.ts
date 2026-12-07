import { describe, expect, it } from 'vitest';
import { isServiceDiscontinued } from '@/lib/services/discontinued';

describe('isServiceDiscontinued', () => {
  it('flags the stopped services', () => {
    for (const slug of ['cazier-judiciar-persoana-fizica', 'cazier-fiscal', 'cazier-auto', 'certificat-integritate', 'certificat-nastere', 'certificat-celibat', 'extras-multilingv-certificat-casatorie']) {
      expect(isServiceDiscontinued(slug)).toBe(true);
    }
  });
  it('keeps constatator, CF and topograf services live', () => {
    for (const slug of ['certificat-constatator', 'extras-carte-funciara', 'identificare-imobil', 'copie-plan-cadastral', 'rovinieta', null, undefined, '']) {
      expect(isServiceDiscontinued(slug)).toBe(false);
    }
  });
});
