export const useGameStore = defineStore('game', () => {
  const history = ref<(string | null)[][]>([Array(9).fill(null)])
  const currentMove = ref(0)

  const xIsNext = computed(() => currentMove.value % 2 === 0)
  const currentSquares = computed(() => history.value[currentMove.value])

  function handlePlay(nextSquares: (string | null)[]) {
    const nextHistory = [...history.value.slice(0, currentMove.value + 1), nextSquares]
    history.value = nextHistory
    currentMove.value = nextHistory.length - 1
  }

  function jumpTo(move: number) {
    currentMove.value = move
  }

  return { history, currentMove, xIsNext, currentSquares, handlePlay, jumpTo }
})
