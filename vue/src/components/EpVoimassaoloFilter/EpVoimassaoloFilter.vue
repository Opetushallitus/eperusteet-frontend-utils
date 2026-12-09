<template>
  <div class="flex self-center flex-wrap lg:flex-row flex-col toggles">
    <EpToggle
      v-model="queryData.tuleva"
      class="haku-toggle"
      :is-s-witch="false"
    >
      <span
        v-if="queryData.tuleva"
        class="sr-only"
      >{{ $t('valittu') }}</span>
      <span class="sr-only">{{ $t('voimassaolo-filtteri') }}</span>
      {{ $t('tulossa-voimaan') }}
    </EpToggle>
    <EpToggle
      v-model="queryData.voimassaolo"
      class="haku-toggle"
      :is-s-witch="false"
    >
      <span
        v-if="queryData.voimassaolo"
        class="sr-only"
      >{{ $t('valittu') }}</span>
      <span class="sr-only">{{ $t('voimassaolo-filtteri') }}</span>
      {{ $t('voimassa') }}
    </EpToggle>
    <EpToggle
      v-if="queryData.siirtyma != null"
      v-model="queryData.siirtyma"
      class="haku-toggle"
      :is-s-witch="false"
    >
      <span
        v-if="queryData.siirtyma"
        class="sr-only"
      >{{ $t('valittu') }}</span>
      <span class="sr-only">{{ $t('voimassaolo-filtteri') }}</span>
      {{ $t('ajoitus-siirtyma') }}
    </EpToggle>
    <EpToggle
      v-model="queryData.poistunut"
      class="haku-toggle"
      :is-s-witch="false"
    >
      <span
        v-if="queryData.poistunut"
        class="sr-only"
      >{{ $t('valittu') }}</span>
      <span class="sr-only">{{ $t('voimassaolo-filtteri') }}</span>
      {{ $t('ei-voimassa') }}
    </EpToggle>
    <EpToggle
      v-if="queryData.poistettu != null"
      v-model="queryData.poistettu"
      class="haku-toggle"
      :is-s-witch="false"
    >
      <span
        v-if="queryData.poistettu"
        class="sr-only"
      >{{ $t('valittu') }}</span>
      {{ $t('poistettu') }}
    </EpToggle>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import EpToggle from '@shared/components/forms/EpToggle.vue';

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['update:modelValue']);

const queryData = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
});
</script>

<style scoped lang="scss">
@import '@shared/styles/_variables.scss';
@import '@shared/styles/_mixins.scss';

.toggles {
  padding-bottom: 10px;

  .haku-toggle {
    padding: 2px 7px 2px 0px;
    margin-right: 7px;
    margin-bottom: 5px;

    @media(max-width: 992px) {
      padding: 15px 0px;
    }
  }
}

</style>
