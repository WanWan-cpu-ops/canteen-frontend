import { ref, onMounted } from 'vue'

const CARD_WIDTH = 280
const GAP = 20
const MIN_COLUMNS = 2
const MAX_COLUMNS = 5
const MAX_CONTAINER_WIDTH = 1200

export function useFixedWidth() {
  const containerWidth = ref(MAX_CONTAINER_WIDTH)

  const calculateWidth = () => {
    const viewportWidth = window.innerWidth
    
    let columns = Math.min(
      MAX_COLUMNS,
      Math.max(
        MIN_COLUMNS,
        Math.floor((viewportWidth - 40) / (CARD_WIDTH + GAP))
      )
    )
    
    const calculatedWidth = columns * (CARD_WIDTH + GAP) - GAP
    
    containerWidth.value = Math.min(calculatedWidth, MAX_CONTAINER_WIDTH)
  }

  onMounted(() => {
    calculateWidth()
  })

  return {
    containerWidth,
    recalculate: calculateWidth
  }
}
