import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Maaraykset } from '@shared/api/eperusteet';
import { MaarayksetApiAxiosParamCreator } from '@shared/generated/eperusteet';
import { MaarayksetStore } from '../MaarayksetStore';

vi.mock('@shared/api/eperusteet', () => ({
  Maaraykset: {
    getMaaraykset: vi.fn(async () => ({ data: {} })),
  },
}));

describe('MaarayksetStore poistettu filtering', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each([true, false])('passes poistettu=%s without replacing validity filters', async (poistettu) => {
    const store = new MaarayksetStore();
    store.fetch({ poistettu, voimassaolo: true, julkaistu: true, sivu: 2 });
    await store.fetch.flush();

    const args = vi.mocked(Maaraykset.getMaaraykset).mock.calls[0];
    const request = MaarayksetApiAxiosParamCreator().getMaaraykset(...args);
    const params = new URL(request.url, 'http://localhost').searchParams;
    expect(params.get('poistettu')).toBe(String(poistettu));
    expect(params.get('voimassa')).toBe('true');
    expect(params.get('julkaistu')).toBe('true');
    expect(params.get('sivu')).toBe('2');
  });

  it('includes deleted items in shared links and ignores unrelated search filters', async () => {
    const store = new MaarayksetStore();
    store.fetch({ maaraysId: 123, kieli: 'fi', nimi: 'other', voimassaolo: true });
    await store.fetch.flush();

    const args = vi.mocked(Maaraykset.getMaaraykset).mock.calls[0];
    const request = MaarayksetApiAxiosParamCreator().getMaaraykset(...args);
    const params = new URL(request.url, 'http://localhost').searchParams;
    expect(params.get('maaraysId')).toBe('123');
    expect(params.get('kieli')).toBe('fi');
    expect(params.get('poistettu')).toBe('true');
    expect(params.get('luonnos')).toBe('true');
    expect(params.get('julkaistu')).toBe('true');
    expect(params.has('nimi')).toBe(false);
    expect(params.has('voimassa')).toBe(false);
  });
});
