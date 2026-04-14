<script setup>
defineProps({
  winner: String,
  isDraw: Boolean,
  winnerName: String
})
defineEmits(['play-again', 'home'])
</script>

<template>
  <div class="modal-overlay">
    <div class="modal">
      <div class="modal-icon">{{ isDraw ? '🤝' : '🎉' }}</div>
      <h2 v-if="isDraw">It's a Draw!</h2>
      <h2 v-else>{{ winnerName }} Wins!</h2>
      <p
        v-if="!isDraw"
        :class="['winner-mark', winner === 'X' ? 'x-color' : 'o-color']"
      >
        {{ winner }}
      </p>
      <div class="modal-actions">
        <button class="btn-primary" @click="$emit('play-again')">Play Again</button>
        <button class="btn-secondary" @click="$emit('home')">Home</button>
      </div>
    </div>
  </div>
</template>
