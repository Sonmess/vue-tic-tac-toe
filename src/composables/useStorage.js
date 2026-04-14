const KEY = 'ttt_data'

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? {} }
  catch { return {} }
}

function persist(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) } catch {}
}

export function useStorage() {
  function loadPlayer() {
    return load().player ?? null
  }

  function savePlayer(player) {
    const data = load()
    data.player = player
    persist(data)
  }

  // Scores are only loaded/saved to localStorage when saveData is enabled.
  // Otherwise they stay in component memory for the session.
  function loadScores(nickname, size, mode) {
    if (!nickname) return { X: 0, O: 0, draw: 0 }
    return load().scores?.[`${nickname}_${size}_${mode}`] ?? { X: 0, O: 0, draw: 0 }
  }

  function saveScore(nickname, size, mode, scores) {
    if (!nickname) return
    const data = load()
    data.scores = data.scores ?? {}
    data.scores[`${nickname}_${size}_${mode}`] = scores
    persist(data)
  }

  return { loadPlayer, savePlayer, loadScores, saveScore }
}
