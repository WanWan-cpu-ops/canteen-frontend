<template>
  <div class="favorites">
    <el-card>
      <template #header>
        <h2>我的收藏</h2>
      </template>

      <div>
        <DishCardGrid :items="favorites" :loading="loading" :skeleton-count="4" :show-empty="false">
          <template #default="{ item: dish, loading: isLoading }">
            <DishCard 
              :dish="dish" 
              :loading="isLoading" 
              :show-delete="true"
              @click="handleDishClick"
              @delete="handleDeleteFavorite"
            />
          </template>
        </DishCardGrid>
        <el-empty v-if="!loading && favorites.length === 0" description="暂无收藏菜品，快去浏览菜品吧" />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getFavorites, removeFavorite as removeFavoriteApi } from '@/api/favorite'
import { ElMessage, ElMessageBox } from 'element-plus'
import DishCard from '@/components/DishCard.vue'
import DishCardGrid from '@/components/DishCardGrid.vue'

const router = useRouter()
const favorites = ref([])
const loading = ref(true)

const loadFavorites = async () => {
  loading.value = true
  try {
    const res = await getFavorites()
    favorites.value = res.data || []
  } catch (error) {
    ElMessage.error('加载收藏失败')
  } finally {
    loading.value = false
  }
}

const handleDishClick = (dish) => {
  router.push(`/student/dishes/${dish.id}`)
}

const handleDeleteFavorite = async (dish) => {
  try {
    await ElMessageBox.confirm('确定要取消收藏吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await removeFavoriteApi(dish.id)
    ElMessage.success('已取消收藏')
    loadFavorites()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}

onMounted(() => {
  loadFavorites()
})
</script>

<style scoped>
.favorites {
  width: 100%;
}
</style>
