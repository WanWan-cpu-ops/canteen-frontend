<template>
  <div class="dish-card-wrapper">
    <el-card class="dish-card" shadow="hover" @click="handleClick">
      <el-skeleton :loading="loading" animated>
        <template #template>
          <el-skeleton-item variant="image" style="height: 180px" />
          <div style="padding-top: 10px">
            <el-skeleton-item variant="h3" style="width: 80%; margin-bottom: 8px" />
            <el-skeleton-item variant="text" style="width: 60%; margin-bottom: 5px" />
            <el-skeleton-item variant="text" style="width: 40%; margin-bottom: 8px" />
            <el-skeleton-item variant="text" style="width: 50%; margin-bottom: 8px" />
            <el-skeleton-item variant="text" style="width: 40%" />
          </div>
        </template>
        <template #default>
          <el-image :src="dish.image || '/default-dish.jpg'" fit="cover" class="dish-image" />
          <div class="dish-info">
            <h3 class="dish-name">{{ dish.name }}</h3>
            <p v-if="dish.canteenName" class="canteen-name">{{ dish.canteenName }}</p>
            <p v-if="dish.categoryName" class="category-tag">{{ dish.categoryName }}</p>
            <div v-if="dish.rating !== undefined" class="rating-row">
              <el-rate v-model="dish.rating" disabled :colors="['#F7BA2A', '#F7BA2A', '#FF9900']" />
              <span v-if="dish.matchRate" class="match-rate">匹配度 {{ dish.matchRate }}%</span>
              <span v-else-if="dish.reviewCount !== undefined" class="rating-count">({{ dish.reviewCount }})</span>
            </div>
            <div v-if="dish.price !== undefined" class="price-row">
              <span class="price">¥{{ dish.price }}</span>
              <slot name="action">
                <el-button
                  v-if="showFavorite !== undefined"
                  :type="dish.isFavorite ? 'warning' : 'primary'"
                  size="small"
                  circle
                  @click.stop="handleToggleFavorite"
                >
                  <el-icon>
                    <star v-if="dish.isFavorite" />
                    <star-filled v-else />
                  </el-icon>
                </el-button>
                <el-button
                  v-if="showDelete !== undefined"
                  type="danger"
                  size="small"
                  circle
                  @click.stop="handleDelete"
                >
                  <el-icon><delete /></el-icon>
                </el-button>
              </slot>
            </div>
          </div>
        </template>
      </el-skeleton>
    </el-card>
  </div>
</template>

<script setup>
import { Star, StarFilled, Delete } from '@element-plus/icons-vue'

const props = defineProps({
  dish: { type: Object, required: true },
  loading: { type: Boolean, default: false },
  showFavorite: { type: Boolean, default: undefined },
  showDelete: { type: Boolean, default: undefined }
})

const emit = defineEmits(['click', 'toggle-favorite', 'delete'])

const handleClick = () => {
  if (!props.loading) {
    emit('click', props.dish)
  }
}

const handleToggleFavorite = () => {
  emit('toggle-favorite', props.dish)
}

const handleDelete = () => {
  emit('delete', props.dish)
}
</script>

<style scoped>
.dish-card-wrapper {
  width: 280px;
  flex-shrink: 0;
}

.dish-card {
  cursor: pointer;
  transition: transform 0.3s;
  height: 100%;
}

.dish-card:hover {
  transform: translateY(-5px);
}

.dish-image {
  width: 100%;
  height: 180px;
  border-radius: 4px;
}

.dish-info {
  padding-top: 10px;
}

.dish-name {
  margin: 0 0 8px 0;
  font-size: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.canteen-name {
  margin: 0 0 5px 0;
  font-size: 13px;
  color: #909399;
}

.category-tag {
  display: inline-block;
  padding: 2px 8px;
  background-color: #ecf5ff;
  color: #409eff;
  border-radius: 4px;
  font-size: 12px;
  margin-bottom: 8px;
}

.rating-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.match-rate {
  margin-left: 10px;
  color: #67c23a;
  font-size: 12px;
  font-weight: bold;
}

.rating-count {
  margin-left: 8px;
  color: #909399;
  font-size: 12px;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  color: #f56c6c;
  font-size: 18px;
  font-weight: bold;
}
</style>
