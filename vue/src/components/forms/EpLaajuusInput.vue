<template>
  <div v-if="!isEditing">
    <div v-if="naytettava">
      {{ model }}
      <slot>
        {{ $t('osaamispiste') }}
      </slot>
    </div>
    <div v-else>
      -
    </div>
  </div>
  <div
    v-else
    class="flex flex-col"
  >
    <div class="flex items-center">
      <div class="grow">
        <ep-input
          v-if="nollaSallittu"
          v-model="tekstiarvo"
          type="string"
          :is-editing="isEditing"
          :validation="validation"
        />
        <ep-input
          v-else
          v-model="model"
          type="number"
          min="0"
          max="999"
          :is-editing="isEditing"
          :validation="validation"
          @focus="onInputFocus"
        />
      </div>
      <div class="ml-2">
        <slot>
          {{ $t('osaamispiste') }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import _ from 'lodash';
import EpInput from '@shared/components/forms/EpInput.vue';
import { useVuelidate } from '@vuelidate/core';

const props = defineProps({
  modelValue: {
    type: Number,
    required: false,
    default: undefined,
  },
  isEditing: {
    type: Boolean,
    default: false,
  },
  validation: {
    type: Object,
    default: null,
  },
  nollaSallittu: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue']);

const MAKSIMI = 9999;

// Use vuelidate for validation
const v$ = useVuelidate();

// Initialize the model with the value from props
const model = ref(props.nollaSallittu ? props.modelValue : (props.modelValue || 0));

// Watch for changes in the value prop
watch(() => props.modelValue, (newValue) => {
  model.value = newValue;
}, { immediate: true });

// Watch for changes to the model
watch(() => model.value, (newValue) => {
  if (props.nollaSallittu) {
    return;
  }
  if (!isNaN(Number(newValue))) {
    model.value = Math.max(Math.min(MAKSIMI, Number(newValue)), 0);
  }
  emit('update:modelValue', model.value);
}, { immediate: true });

const naytettava = computed(() => {
  return props.nollaSallittu ? !_.isNil(model.value) : !!model.value;
});

const tekstiarvo = computed({
  get: () => _.isNil(model.value) ? '' : String(model.value),
  set: (arvo: string) => {
    const syote = _.trim(arvo);
    if (syote === '') {
      model.value = null as any;
      emit('update:modelValue', null);
    }
    else if (/^\d+$/.test(syote)) {
      model.value = Math.min(MAKSIMI, Number(syote));
      emit('update:modelValue', model.value);
    }
  },
});

const onInputFocus = () => {
  if (model.value === 0) {
    emit('update:modelValue', undefined);
  }
};
</script>

<style lang="scss" scoped>
</style>
