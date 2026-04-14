import { ref, computed } from 'vue'

const WIN_LENGTH = 3

function findWinner(board, size) {
  function checkSequence(indices) {
    const mark = board[indices[0]]
    if (!mark) return null
    return indices.every(i => board[i] === mark) ? { mark, cells: indices } : null
  }

  // Rows
  for (let r = 0; r < size; r++) {
    for (let c = 0; c <= size - WIN_LENGTH; c++) {
      const indices = Array.from({ length: WIN_LENGTH }, (_, k) => r * size + c + k)
      const result = checkSequence(indices)
      if (result) return result
    }
  }

  // Columns
  for (let c = 0; c < size; c++) {
    for (let r = 0; r <= size - WIN_LENGTH; r++) {
      const indices = Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + c)
      const result = checkSequence(indices)
      if (result) return result
    }
  }

  // Diagonal ↘
  for (let r = 0; r <= size - WIN_LENGTH; r++) {
    for (let c = 0; c <= size - WIN_LENGTH; c++) {
      const indices = Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + (c + k))
      const result = checkSequence(indices)
      if (result) return result
    }
  }

  // Diagonal ↙
  for (let r = 0; r <= size - WIN_LENGTH; r++) {
    for (let c = WIN_LENGTH - 1; c < size; c++) {
      const indices = Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + (c - k))
      const result = checkSequence(indices)
      if (result) return result
    }
  }

  return null
}

export function useGame(size) {
  const board = ref(Array(size * size).fill(null))
  const currentPlayer = ref('X')
  const gameResult = ref(null)
  const isDraw = ref(false)

  const winner = computed(() => gameResult.value?.mark ?? null)
  const winningCells = computed(() => gameResult.value?.cells ?? [])

  function makeMove(index) {
    if (board.value[index] || gameResult.value || isDraw.value) return

    board.value = board.value.map((cell, i) => (i === index ? currentPlayer.value : cell))

    const result = findWinner(board.value, size)
    if (result) {
      gameResult.value = result
    } else if (board.value.every(Boolean)) {
      isDraw.value = true
    } else {
      currentPlayer.value = currentPlayer.value === 'X' ? 'O' : 'X'
    }
  }

  function resetGame() {
    board.value = Array(size * size).fill(null)
    currentPlayer.value = 'X'
    gameResult.value = null
    isDraw.value = false
  }

  return { board, currentPlayer, winner, isDraw, winningCells, makeMove, resetGame }
}
