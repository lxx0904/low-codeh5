<template>
  <div v-for="(item, index) in store.previewComponents" :key="index">
    <component
      :is="previewComponents[item.type]"
      :props="item.props"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { useEditorStore } from "@/stores/editor";
import { previewComponents } from "@/components/preview";
const store = useEditorStore();
const handleSubmit = () => {
  alert(JSON.stringify(store.previewComponents));
};
</script>
