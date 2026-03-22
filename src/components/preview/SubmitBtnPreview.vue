<template>
  <div class="submit-btn-preview p-3">
    <el-button
      class="w-full"
      size="large"
      :style="{ backgroundColor: props.bgColor, borderColor: props.bgColor }"
      type="primary"
      @click="handleSubmit"
    >
      {{ props.text }}
    </el-button>
  </div>
</template>

<script setup>
defineProps({
  props: {
    type: Object,
    required: true,
  },
});
const emit = defineEmits(["submit"]);
const handleSubmit = () => {
  emit("submit");
};
</script>
