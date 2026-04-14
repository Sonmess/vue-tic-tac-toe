<script setup>
import { ref } from 'vue'
import { useStorage } from '../composables/useStorage.js'

const emit = defineEmits(['start'])
const { loadPlayer, savePlayer } = useStorage()

const mode = ref('cpu')
const gridSize = ref(3)
const saveData = ref(false)
const nickname = ref('')
const nicknameError = ref('')

// Pre-fill nickname if a player was previously saved
const existingPlayer = loadPlayer()
if (existingPlayer) {
  saveData.value = true
  nickname.value = existingPlayer.nickname
}

function startGame() {
  if (saveData.value) {
    if (!nickname.value.trim()) {
      nicknameError.value = 'Please enter a nickname'
      return
    }
    savePlayer({ nickname: nickname.value.trim() })
  }

  emit('start', {
    mode: mode.value,
    size: gridSize.value,
    saveData: saveData.value,
    nickname: saveData.value ? nickname.value.trim() : null
  })
}
</script>

<template>
  <div class="start-screen">
    <div class="start-card">
      <div class="title-block">
        <div class="title-marks">
          <span class="title-x">X</span>
          <span class="title-o">O</span>
        </div>
        <h1 class="game-title">Tic Tac Toe</h1>
      </div>

      <!-- Game Mode -->
      <section class="settings-section">
        <h2 class="section-label">Game Mode</h2>
        <div class="toggle-group">
          <button
            :class="['toggle-btn', { active: mode === 'cpu' }]"
            @click="mode = 'cpu'"
          >
            vs CPU
          </button>
          <button
            :class="['toggle-btn', { active: mode === '2player' }]"
            @click="mode = '2player'"
          >
            2 Players
          </button>
        </div>
      </section>

      <!-- Grid Size -->
      <section class="settings-section">
        <h2 class="section-label">Grid Size</h2>
        <div class="toggle-group three">
          <button :class="['toggle-btn', { active: gridSize === 3 }]" @click="gridSize = 3">
            3×3
          </button>
          <button :class="['toggle-btn', { active: gridSize === 4 }]" @click="gridSize = 4">
            4×4
          </button>
          <button :class="['toggle-btn', { active: gridSize === 5 }]" @click="gridSize = 5">
            5×5
          </button>
        </div>
      </section>

      <!-- Save Data -->
      <section class="settings-section">
        <label class="save-toggle">
          <input type="checkbox" v-model="saveData" />
          <span class="checkbox-custom"></span>
          <span class="checkbox-label">Save my score</span>
        </label>

        <Transition name="slide">
          <div v-if="saveData" class="nickname-field">
            <input
              v-model="nickname"
              type="text"
              placeholder="Your nickname"
              maxlength="20"
              :class="['nickname-input', { error: nicknameError }]"
              @input="nicknameError = ''"
              @keyup.enter="startGame"
            />
            <span v-if="nicknameError" class="error-msg">{{ nicknameError }}</span>
          </div>
        </Transition>
      </section>

      <button class="start-btn" @click="startGame">Start Game</button>
    </div>
  </div>
</template>
