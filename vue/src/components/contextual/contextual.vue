<template src="./contextual.html"></template>
<script lang="ts" setup>
import { computed, ref } from "vue";
import { Present } from "../present";
import {
  CONTEXTUAL_DEFAULT_PROPS,
  type ContextualEvent,
  type ContextualProps,
} from "@/core";

// Component setup (props, emits, injects)
// ----------------------------------------------------------------------------
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ContextualProps>(), {
  ...CONTEXTUAL_DEFAULT_PROPS,
});
const emit = defineEmits(["close"]) as unknown as ContextualEvent;
const present = ref<{ open: () => void; close: () => void } | null>(null);

// `point` wins. Otherwise read x / y from the event object.
const position = computed(() => {
  if (props.point) return props.point;
  return {
    x: props.event?.clientX ?? 0,
    y: props.event?.clientY ?? 0,
  };
});

// Methods
// ----------------------------------------------------------------------------
const onClose = (type?: string) => emit("close", type);

defineExpose({
  open: () => present.value?.open(),
  close: () => present.value?.close(),
});
</script>
