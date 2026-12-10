<template>
  <div
    v-for="(ryhma, ryhmaIndex) in tavoiteryhmat"
    :key="ryhma.id ?? ryhmaIndex"
    class="mb-4"
  >
    <EpHeading
      :level="otsikkoTaso"
      class="text-primary"
    >
      {{ $kaanna(ryhma.otsikko) }}
    </EpHeading>
    <ul>
      <li
        v-for="(tavoite, index) in ryhma.tavoitteet"
        :key="tavoite.id ?? index"
      >
        {{ $kaanna(tavoite) }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { KoulutuksenOsaDto } from '@shared/api/eperusteet';
import EpHeading from '@shared/components/EpHeading/EpHeading.vue';
import { $kaanna } from '@shared/utils/globals';

withDefaults(defineProps<{
  tavoiteryhmat?: KoulutuksenOsaDto['tavoiteryhmat'];
  otsikkoTaso?: number;
}>(), {
  tavoiteryhmat: () => [],
  otsikkoTaso: 4,
});
</script>
