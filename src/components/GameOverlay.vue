<template>
  <div class="overlay">
    <div class="modal">
      <h2 v-if="winner">Winner: {{ winner }}!</h2>
      <h2 v-else>It's a Draw!</h2>
      <button @click="$emit('restart')">Play Again</button>
    </div>
  </div>
</template>

<script setup>
defineProps(['winner', 'isDraw'])
defineEmits(['restart'])
</script>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}
.modal {
  background: white;
  padding: 40px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  width: 80%;
  max-width: 300px;
}
h2 { margin-top: 0; color: var(--text); }
</style>
