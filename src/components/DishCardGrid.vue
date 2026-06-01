<template>
  <div class="dish-card-grid">
    <div 
      v-for="(item, index) in (loading ? Array(skeletonCount).fill(null) : items)" 
      :key="getKey(item, index)"
      class="dish-card-container"
    >
      <slot :item="item" :index="index" :loading="loading"></slot>
    </div>
    <div v-if="showEmpty && !loading && items.length === 0" class="empty-container">
      <slot name="empty"></slot>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  items: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  skeletonCount: { type: Number, default: 4 },
  showEmpty: { type: Boolean, default: true }
})

const getKey = (item, index) => {
  return item?.id || `skeleton-${index}`
}
</script>

<style scoped>
.dish-card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  min-height: 300px;
}

.dish-card-container {
  display: flex;
  min-width: 280px;
  width: 280px;
  flex-shrink: 0;
}

.empty-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
