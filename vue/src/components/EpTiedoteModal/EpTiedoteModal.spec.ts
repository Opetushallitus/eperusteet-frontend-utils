import { nextTick } from 'vue';
import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, describe, expect, test, vi } from 'vitest';
import EpTiedoteModal from './EpTiedoteModal.vue';
import EpMultiSelect from '@shared/components/forms/EpMultiSelect.vue';
import { Kielet } from '@shared/stores/kieli';
import { Kieli } from '@shared/tyypit';
import { globalStubs } from '@shared/utils/__tests__/stubs';

const asiasanaEhdotukset = {
  fi: 'Suomen ehdotus',
  sv: 'Svenskt förslag',
};
const uusiAsiasana = {
  fi: 'uusi asiasana',
  sv: 'nytt nyckelord',
};
const asiasanaValilyonneilla = `  ${uusiAsiasana.fi}  `;
const pelkatValilyonnit = '   ';

async function avaaModal() {
  const tiedotteetStore = {
    getAsiasanat: vi.fn().mockResolvedValue({
      fi: [asiasanaEhdotukset.fi],
      sv: [asiasanaEhdotukset.sv],
    }),
  };

  const wrapper = mount(EpTiedoteModal, {
    props: { tiedotteetStore: tiedotteetStore as any },
    global: {
      ...globalStubs,
    },
    attachTo: document.body,
  });

  await wrapper.find('.ep-button__btn').trigger('click');
  await flushPromises();

  return {
    wrapper,
    select: wrapper.findComponent(EpMultiSelect),
    tiedotteetStore,
  };
}

describe('EpTiedoteModal keyword selection', () => {
  afterEach(() => {
    Kielet.setSisaltoKieli(Kieli.fi);
    document.body.innerHTML = '';
  });

  test('loads suggestions for the active content language', async () => {
    const { wrapper, select, tiedotteetStore } = await avaaModal();

    expect(tiedotteetStore.getAsiasanat).toHaveBeenCalledOnce();
    expect(select.props('options')).toEqual([asiasanaEhdotukset.fi]);

    Kielet.setSisaltoKieli(Kieli.sv);
    await nextTick();

    expect(select.props('options')).toEqual([asiasanaEhdotukset.sv]);
    wrapper.unmount();
  });

  test('trims added keywords and ignores whitespace-only input', async () => {
    const { wrapper, select } = await avaaModal();

    await select.vm.$emit('tag', asiasanaValilyonneilla);
    await nextTick();
    expect(select.props('modelValue')).toEqual([uusiAsiasana.fi]);

    await select.vm.$emit('tag', pelkatValilyonnit);
    await nextTick();
    expect(select.props('modelValue')).toEqual([uusiAsiasana.fi]);

    wrapper.unmount();
  });

  test('stores selected keywords separately for each content language', async () => {
    const { wrapper, select } = await avaaModal();

    await select.vm.$emit('tag', uusiAsiasana.fi);
    await nextTick();

    Kielet.setSisaltoKieli(Kieli.sv);
    await nextTick();
    expect(select.props('modelValue')).toEqual([]);

    await select.vm.$emit('tag', uusiAsiasana.sv);
    await nextTick();
    expect(select.props('modelValue')).toEqual([uusiAsiasana.sv]);

    Kielet.setSisaltoKieli(Kieli.fi);
    await nextTick();
    expect(select.props('modelValue')).toEqual([uusiAsiasana.fi]);

    wrapper.unmount();
  });
});
