<template>
  <div class="menu">
    <h1>Tic Tac Toe</h1>
    <div>
      <label>Mode:</label>
      <button @click="config.mode = 'pvp'" :class="{ active: config.mode === 'pvp' }">2 Players</button>
      <button @click="config.mode = 'cpu'" :class="{ active: config.mode === 'cpu' }">vs CPU</button>
    </div>
    <div>
      <label>Size:</label>
      <button @click="config.size = 3" :class="{ active: config.size === 3 }">3x3</button>
      <button @click="config.size = 4" :class="{ active: config.size === 4 }">4x4</button>
      <button @click="config.size = 5" :class="{ active: config.size === 5 }">5x5</button>
    </div>
    <div class="save-data">
      <label>
        <input type="checkbox" v-model="shouldSave"> Save my data
      </label>
      <input v-if="shouldSave" type="text" :value="nickname" @input="$emit('update:nickname', $event.target.value)" placeholder="Enter nickname">
    </div>
    <button @click="$emit('start', config)">Start Game</button>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
const props = defineProps(['nickname'])
defineEmits(['start', 'update:nickname'])

const config = reactive({ mode: 'pvp', size: 3 })
const shouldSave = ref(!!props.nickname)
</script>

<style scoped>
label { display: block; margin: 15px 0 5px; font-weight: bold; }
h1 { text-align: center; color: var(--primary); margin-bottom: 30px; }
.save-data { margin-top: 20px; border-top: 1px solid #eee; padding-top: 10px; }
</style>
