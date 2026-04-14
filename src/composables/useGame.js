import { ref } from 'vue'

export function useGame() {
  const size = ref(3)
  const mode = ref('pvp')
  const board = ref([])
  const currentPlayer = ref('X')
  const winner = ref(null)
  const isDraw = ref(false)
  const isGameOver = ref(false)

  const initGame = (config) => {
    size.value = config.size
    mode.value = config.mode
    board.value = Array(size.value * size.value).fill(null)
    currentPlayer.value = 'X'
    winner.value = null
    isDraw.value = false
    isGameOver.value = false
  }

  const makeMove = (index) => {
    if (board.value[index] || isGameOver.value) return

    board.value[index] = currentPlayer.value
    checkGameStatus()

    if (!isGameOver.value) {
      currentPlayer.value = currentPlayer.value === 'X' ? 'O' : 'X'
      if (mode.value === 'cpu' && currentPlayer.value === 'O') {
        setTimeout(cpuMove, 500)
      }
    }
  }

  const cpuMove = () => {
    const emptyCells = board.value
      .map((v, i) => v === null ? i : null)
      .filter(v => v !== null)
    
    if (emptyCells.length > 0) {
      const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)]
      makeMove(randomIndex)
    }
  }

  const checkGameStatus = () => {
    const s = size.value
    const lines = []

    // Rows
    for (let i = 0; i < s; i++) {
      lines.push(Array.from({ length: s }, (_, j) => i * s + j))
    }
    // Columns
    for (let i = 0; i < s; i++) {
      lines.push(Array.from({ length: s }, (_, j) => j * s + i))
    }
    // Diagonals
    lines.push(Array.from({ length: s }, (_, i) => i * (s + 1)))
    lines.push(Array.from({ length: s }, (_, i) => (i + 1) * (s - 1)))

    for (const line of lines) {
      const first = board.value[line[0]]
      if (first && line.every(idx => board.value[idx] === first)) {
        winner.value = first
        isGameOver.value = true
        return
      }
    }

    if (!board.value.includes(null)) {
      isDraw.value = true
      isGameOver.value = true
    }
  }

  return {
    board, currentPlayer, winner, isDraw, isGameOver,
    initGame, makeMove
  }
}
