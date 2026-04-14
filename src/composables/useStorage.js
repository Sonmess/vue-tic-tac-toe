import { ref } from 'vue'

export function useStorage() {
  const nickname = ref(localStorage.getItem('ttt_nickname') || '')
  const scores = ref(JSON.parse(localStorage.getItem('ttt_scores') || '{"X": 0, "O": 0, "Draws": 0}'))

  const saveNickname = (name) => {
    nickname.value = name
    localStorage.setItem('ttt_nickname', name)
  }

  const saveScore = (winner) => {
    if (winner === 'X') scores.value.X++
    else if (winner === 'O') scores.value.O++
    else scores.value.Draws++
    localStorage.setItem('ttt_scores', JSON.stringify(scores.value))
  }

  const resetScores = () => {
    scores.value = { X: 0, O: 0, Draws: 0 }
    localStorage.setItem('ttt_scores', JSON.stringify(scores.value))
  }

  return { nickname, scores, saveNickname, saveScore, resetScores }
}
