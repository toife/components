<style lang="scss" src="@/core/features/icon/icon.scss" scoped></style>
<template src="./icon.html"></template>
<script lang="ts" setup>
import { computed } from "vue";
import { ICON_DEFAULT_PROPS, getIconAttrs, icon, type IconProps } from "@/core";

// Component setup (props, emits, injects)
// ----------------------------------------------------------------------------
const props = withDefaults(defineProps<IconProps>(), {
  ...ICON_DEFAULT_PROPS,
});

// Computed properties
// ----------------------------------------------------------------------------
const resolved = computed(() => icon.resolve(props.name));

const iconAttrs = computed(() =>
  getIconAttrs({
    role: props.role,
    size: props.size,
  }),
);
</script>
