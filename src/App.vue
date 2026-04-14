<template>
  <div class="container">
    <GameMenu 
      v-if="view === 'menu'" 
      @start="startGame" 
      :nickname="nickname" 
      @update:nickname="saveNickname" 
    />
    <div v-else class="game-view">
      <div class="score-board">
        <span>{{ nickname || 'Player X' }}: {{ scores.X }}</span>
        <span>Draws: {{ scores.Draws }}</span>
        <span>{{ mode === 'cpu' ? 'CPU' : 'Player O' }}: {{ scores.O }}</span>
      </div>
      <GameBoard :board="board" :size="size" @move="handleMove" />
      <button @click="view = 'menu'">Quit to Menu</button>
      <GameOverlay v-if="isGameOver" :winner="winner" :isDraw="isDraw" @restart="restartGame" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import GameMenu from './components/GameMenu.vue'
import GameBoard from './components/GameBoard.vue'
import GameOverlay from './components/GameOverlay.vue'
import { useGame } from './composables/useGame'
import { useStorage } from './composables/useStorage'

const view = ref('menu')
const size = ref(3)
const mode = ref('pvp')
const { board, winner, isDraw, isGameOver, initGame, makeMove } = useGame()
const { nickname, scores, saveNickname, saveScore } = useStorage()

const startGame = (config) => {
  size.value = config.size
  mode.value = config.mode
  initGame(config)
  view.value = 'game'
}

const restartGame = () => {
  initGame({ size: size.value, mode: mode.value })
}

const handleMove = (index) => {
  makeMove(index)
}

watch(isGameOver, (ended) => {
  if (ended) {
    saveScore(winner.value)
  }
})
</script>
