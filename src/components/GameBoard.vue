<script setup>
import { ref, computed, watch } from 'vue'
import { useGame } from '../composables/useGame.js'
import { useCpu } from '../composables/useCpu.js'
import { useStorage } from '../composables/useStorage.js'
import WinnerModal from './WinnerModal.vue'

const props = defineProps({ config: Object })
const emit = defineEmits(['home'])

const { getBestMove } = useCpu()
const { saveScore, loadScores } = useStorage()

const { board, currentPlayer, winner, isDraw, winningCells, makeMove, resetGame } = useGame(props.config.size)

// Scores persist in memory for the session; synced to localStorage if saveData is on
const scores = ref(
  loadScores(props.config.nickname, props.config.size, props.config.mode)
)

const showModal = ref(false)

const player1Label = computed(() => props.config.nickname || 'Player 1')
const player2Label = computed(() => props.config.mode === 'cpu' ? 'CPU' : 'Player 2')

const isCpuTurn = computed(() =>
  props.config.mode === 'cpu' &&
  currentPlayer.value === 'O' &&
  !winner.value &&
  !isDraw.value
)

// CPU move with a small delay for UX feel
let cpuThinking = false
watch(isCpuTurn, async (val) => {
  if (!val || cpuThinking) return
  cpuThinking = true
  await new Promise(r => setTimeout(r, 480))
  if (isCpuTurn.value) {
    const move = getBestMove(board.value, props.config.size, 'O', 'X')
    if (move !== null) makeMove(move)
  }
  cpuThinking = false
})

watch([winner, isDraw], () => {
  if (!winner.value && !isDraw.value) return

  if (isDraw.value) scores.value.draw++
  else if (winner.value === 'X') scores.value.X++
  else scores.value.O++

  if (props.config.saveData) {
    saveScore(props.config.nickname, props.config.size, props.config.mode, scores.value)
  }

  setTimeout(() => { showModal.value = true }, 700)
})

function handleCellClick(index) {
  if (isCpuTurn.value || winner.value || isDraw.value) return
  makeMove(index)
}

function handleReset() {
  showModal.value = false
  resetGame()
}
</script>

<template>
  <div class="game-board">
    <!-- Header -->
    <div class="game-header">
      <button class="icon-btn" @click="emit('home')" title="Home">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1>Tic Tac Toe</h1>
      <button class="icon-btn" @click="handleReset" title="Restart">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="1 4 1 10 7 10"/>
          <path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
        </svg>
      </button>
    </div>

    <!-- Scoreboard -->
    <div class="scoreboard">
      <div :class="['score-item', { active: currentPlayer === 'X' && !winner && !isDraw }]">
        <span class="score-label">{{ player1Label }}</span>
        <span class="score-mark x-mark">X</span>
        <span class="score-value">{{ scores.X }}</span>
      </div>

      <div class="score-item score-draw">
        <span class="score-label">Draw</span>
        <span class="score-value draw-value">{{ scores.draw }}</span>
      </div>

      <div :class="['score-item', { active: currentPlayer === 'O' && !winner && !isDraw }]">
        <span class="score-label">{{ player2Label }}</span>
        <span class="score-mark o-mark">O</span>
        <span class="score-value">{{ scores.O }}</span>
      </div>
    </div>

    <!-- Status -->
    <div class="status-bar">
      <template v-if="!winner && !isDraw">
        <span class="status-turn">
          {{ currentPlayer === 'X' ? player1Label : player2Label }}'s turn
        </span>
        <span :class="['status-mark', currentPlayer === 'X' ? 'x-color' : 'o-color']">
          ({{ currentPlayer }})
        </span>
      </template>
      <span v-else-if="isDraw" class="status-result">It's a draw!</span>
      <span v-else class="status-result">
        {{ winner === 'X' ? player1Label : player2Label }} wins!
      </span>
    </div>

    <!-- Board -->
    <div class="board" :style="{ '--size': config.size }">
      <button
        v-for="(cell, index) in board"
        :key="index"
        :class="[
          'cell',
          cell ? `mark-${cell.toLowerCase()}` : '',
          winningCells.includes(index) ? 'winning' : ''
        ]"
        :disabled="!!cell || !!winner || isDraw || isCpuTurn"
        @click="handleCellClick(index)"
      >
        <span v-if="cell" class="mark-text">{{ cell }}</span>
      </button>
    </div>

    <!-- Thinking indicator -->
    <div v-if="isCpuTurn && !winner && !isDraw" class="cpu-thinking">
      <span class="dot"></span>
      <span class="dot"></span>
      <span class="dot"></span>
    </div>

    <!-- Winner Modal -->
    <WinnerModal
      v-if="showModal"
      :winner="winner"
      :is-draw="isDraw"
      :winner-name="winner === 'X' ? player1Label : player2Label"
      @play-again="handleReset"
      @home="emit('home')"
    />
  </div>
</template>
