<template>
  <div class="grid" :style="{ gridTemplateColumns: `repeat(${size}, 1fr)` }">
    <div 
      v-for="(cell, i) in board" 
      :key="i" 
      class="cell" 
      :class="{ x: cell === 'X', o: cell === 'O' }"
      @click="$emit('move', i)"
    >
      {{ cell }}
    </div>
  </div>
</template>

<script setup>
defineProps(['board', 'size'])
defineEmits(['move'])
</script>
