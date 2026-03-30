<script setup lang="ts">
const props = defineProps<{
  xIsNext: boolean
  squares: (string | null)[]
}>()

const emit = defineEmits<{
  play: [nextSquares: (string | null)[]]
}>()

const winner = computed(() => calculateWinner(props.squares))

const status = computed(() =>
  winner.value
    ? `Winner: ${winner.value}`
    : `Next player: ${props.xIsNext ? 'X' : 'O'}`
)

function handleClick(i: number) {
  if (winner.value || props.squares[i]) return
  const nextSquares = [...props.squares]
  nextSquares[i] = props.xIsNext ? 'X' : 'O'
  emit('play', nextSquares)
}
</script>

<template>
  <div>
    <div class="status">{{ status }}</div>
    <div class="board-row">
      <Square :value="squares[0]" @square-click="handleClick(0)" />
      <Square :value="squares[1]" @square-click="handleClick(1)" />
      <Square :value="squares[2]" @square-click="handleClick(2)" />
    </div>
    <div class="board-row">
      <Square :value="squares[3]" @square-click="handleClick(3)" />
      <Square :value="squares[4]" @square-click="handleClick(4)" />
      <Square :value="squares[5]" @square-click="handleClick(5)" />
    </div>
    <div class="board-row">
      <Square :value="squares[6]" @square-click="handleClick(6)" />
      <Square :value="squares[7]" @square-click="handleClick(7)" />
      <Square :value="squares[8]" @square-click="handleClick(8)" />
    </div>
  </div>
</template>
