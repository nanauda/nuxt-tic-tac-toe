<script setup lang="ts">
const game = useGameStore()
</script>

<template>
  <div class="game">
    <div class="game-board">
      <Board
        :x-is-next="game.xIsNext"
        :squares="game.currentSquares"
        @play="game.handlePlay"
      />
    </div>
    <div class="game-info">
      <ol>
        <li v-for="(_, move) in game.history" :key="move">
          <button @click="game.jumpTo(move)">
            {{ move > 0 ? `Go to move #${move}` : 'Go to game start' }}
          </button>
        </li>
      </ol>
    </div>
  </div>
</template>
