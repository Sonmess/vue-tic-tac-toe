const WIN_LENGTH = 3

function wouldWin(board, size, pos, mark) {
  const test = board.map((cell, i) => (i === pos ? mark : cell))

  function check(indices) {
    return indices.every(i => test[i] === mark)
  }

  // Rows
  for (let r = 0; r < size; r++) {
    for (let c = 0; c <= size - WIN_LENGTH; c++) {
      if (check(Array.from({ length: WIN_LENGTH }, (_, k) => r * size + c + k))) return true
    }
  }
  // Columns
  for (let c = 0; c < size; c++) {
    for (let r = 0; r <= size - WIN_LENGTH; r++) {
      if (check(Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + c))) return true
    }
  }
  // Diagonal ↘
  for (let r = 0; r <= size - WIN_LENGTH; r++) {
    for (let c = 0; c <= size - WIN_LENGTH; c++) {
      if (check(Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + (c + k)))) return true
    }
  }
  // Diagonal ↙
  for (let r = 0; r <= size - WIN_LENGTH; r++) {
    for (let c = WIN_LENGTH - 1; c < size; c++) {
      if (check(Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + (c - k)))) return true
    }
  }

  return false
}

// Count how many marks a player has in a line (with open ends)
function scorePosition(board, size, pos, mark) {
  const test = board.map((cell, i) => (i === pos ? mark : cell))
  let score = 0

  function countLine(indices) {
    const marks = indices.map(i => test[i])
    const ours = marks.filter(m => m === mark).length
    const empty = marks.filter(m => !m).length
    if (ours + empty === WIN_LENGTH) score += ours
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c <= size - WIN_LENGTH; c++) {
      countLine(Array.from({ length: WIN_LENGTH }, (_, k) => r * size + c + k))
    }
  }
  for (let c = 0; c < size; c++) {
    for (let r = 0; r <= size - WIN_LENGTH; r++) {
      countLine(Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + c))
    }
  }
  for (let r = 0; r <= size - WIN_LENGTH; r++) {
    for (let c = 0; c <= size - WIN_LENGTH; c++) {
      countLine(Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + (c + k)))
    }
  }
  for (let r = 0; r <= size - WIN_LENGTH; r++) {
    for (let c = WIN_LENGTH - 1; c < size; c++) {
      countLine(Array.from({ length: WIN_LENGTH }, (_, k) => (r + k) * size + (c - k)))
    }
  }

  return score
}

export function useCpu() {
  function getBestMove(board, size, cpuMark, playerMark) {
    const empty = board.reduce((acc, cell, i) => (!cell ? [...acc, i] : acc), [])
    if (!empty.length) return null

    // 1. Win immediately
    for (const pos of empty) {
      if (wouldWin(board, size, pos, cpuMark)) return pos
    }

    // 2. Block opponent's immediate win
    for (const pos of empty) {
      if (wouldWin(board, size, pos, playerMark)) return pos
    }

    // 3. Pick the cell with best strategic score (with slight randomness to be beatable)
    // 20% chance of a random move to keep the CPU imperfect
    if (Math.random() < 0.2) {
      return empty[Math.floor(Math.random() * empty.length)]
    }

    let bestScore = -1
    let bestMoves = []

    for (const pos of empty) {
      const s = scorePosition(board, size, pos, cpuMark)
      if (s > bestScore) {
        bestScore = s
        bestMoves = [pos]
      } else if (s === bestScore) {
        bestMoves.push(pos)
      }
    }

    // Among equally scored moves prefer center, then corners, then edges
    const mid = Math.floor(size / 2)
    const centerCells = size % 2 === 1
      ? [mid * size + mid]
      : [(mid - 1) * size + (mid - 1), (mid - 1) * size + mid, mid * size + (mid - 1), mid * size + mid]

    for (const c of centerCells) {
      if (bestMoves.includes(c)) return c
    }

    const corners = [0, size - 1, size * (size - 1), size * size - 1].filter(c => bestMoves.includes(c))
    if (corners.length) return corners[Math.floor(Math.random() * corners.length)]

    return bestMoves[Math.floor(Math.random() * bestMoves.length)]
  }

  return { getBestMove }
}
