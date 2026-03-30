<script setup lang="ts">
defineProps<{
  value: string | null
}>()

const emit = defineEmits<{
  squareClick: []
}>()
</script>

<template>
  <button class="square" @click="emit('squareClick')">
    {{ value }}
  </button>
</template>
