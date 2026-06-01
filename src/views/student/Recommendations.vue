<template>
  <div class="recommendations">
    <el-card>
      <template #header>
        <h2>个性化推荐</h2>
        <p class="subtitle">基于你的评分和收藏历史，为你推荐可能喜欢的菜品</p>
      </template>

      <el-tabs v-model="activeTab" @tab-click="handleTabClick">
        <el-tab-pane label="为你推荐" name="personal">
          <DishCardGrid :items="personalRecommendations" :loading="loading" :skeleton-count="4" :show-empty="false">
            <template #default="{ item: dish, loading: isLoading }">
              <DishCard 
                :dish="dish" 
                :loading="isLoading"
                @click="handleDishClick"
              />
            </template>
          </DishCardGrid>
          <el-empty v-if="!loading && personalRecommendations.length === 0" description="暂无推荐，多评分一些菜品吧" />
        </el-tab-pane>

        <el-tab-pane label="热门菜品" name="hot">
          <DishCardGrid :items="hotDishes" :loading="loading" :skeleton-count="4" :show-empty="false">
            <template #default="{ item: dish, loading: isLoading }">
              <DishCard 
                :dish="dish" 
                :loading="isLoading"
                @click="handleDishClick"
              />
            </template>
          </DishCardGrid>
          <el-empty v-if="!loading && hotDishes.length === 0" description="暂无热门菜品" />
        </el-tab-pane>

        <el-tab-pane label="最新上架" name="new">
          <DishCardGrid :items="newDishes" :loading="loading" :skeleton-count="4" :show-empty="false">
            <template #default="{ item: dish, loading: isLoading }">
              <DishCard 
                :dish="dish" 
                :loading="isLoading"
                @click="handleDishClick"
              />
            </template>
          </DishCardGrid>
          <el-empty v-if="!loading && newDishes.length === 0" description="暂无新菜品" />
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getRecommendations, getHotDishes, getNewDishes } from '@/api/recommend'
import { ElMessage } from 'element-plus'
import DishCard from '@/components/DishCard.vue'
import DishCardGrid from '@/components/DishCardGrid.vue'

const router = useRouter()
const activeTab = ref('personal')
const personalRecommendations = ref([])
const hotDishes = ref([])
const newDishes = ref([])
const loading = ref(true)

const loadRecommendations = async () => {
  try {
    const res = await getRecommendations()
    personalRecommendations.value = res.data || []
  } catch (error) {
    console.error('Failed to load recommendations:', error)
  }
}

const loadHotDishes = async () => {
  try {
    const res = await getHotDishes()
    hotDishes.value = res.data || []
  } catch (error) {
    console.error('Failed to load hot dishes:', error)
  }
}

const loadNewDishes = async () => {
  try {
    const res = await getNewDishes()
    newDishes.value = res.data || []
  } catch (error) {
    console.error('Failed to load new dishes:', error)
  }
}

const handleDishClick = (dish) => {
  router.push(`/student/dishes/${dish.id}`)
}

const handleTabClick = (tab) => {
  if (tab.paneName === 'personal' && personalRecommendations.value.length === 0) {
    loadRecommendations()
  } else if (tab.paneName === 'hot' && hotDishes.value.length === 0) {
    loadHotDishes()
  } else if (tab.paneName === 'new' && newDishes.value.length === 0) {
    loadNewDishes()
  }
}

onMounted(async () => {
  await Promise.all([loadRecommendations(), loadHotDishes(), loadNewDishes()])
  loading.value = false
})
</script>

<style scoped>
.recommendations {
  width: 100%;
}

.subtitle {
  color: #909399;
  font-size: 14px;
  margin: 5px 0 0 0;
}
</style>
