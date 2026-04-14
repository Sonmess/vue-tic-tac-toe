<script setup>
import { ref } from 'vue'
import StartScreen from './components/StartScreen.vue'
import GameBoard from './components/GameBoard.vue'

const currentView = ref('start')
const gameConfig = ref(null)

function startGame(config) {
  gameConfig.value = config
  currentView.value = 'game'
}

function goHome() {
  currentView.value = 'start'
}
</script>

<template>
  <div class="app">
    <Transition name="fade" mode="out-in">
      <StartScreen v-if="currentView === 'start'" @start="startGame" />
      <GameBoard
        v-else-if="currentView === 'game'"
        :config="gameConfig"
        @home="goHome"
      />
    </Transition>
  </div>
</template>
