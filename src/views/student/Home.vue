<template>
  <div class="student-home">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card class="welcome-card">
          <h2>欢迎回来，{{ userStore.userInfo?.username }}</h2>
          <p>探索校园美食，发现你喜欢的菜品</p>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>热门菜品</span>
              <el-button text @click="$router.push('/student/dishes')">查看更多</el-button>
            </div>
          </template>
          <el-row :gutter="15">
            <el-col :span="8" v-for="(dish, index) in (loading ? [1,2,3] : hotDishes)" :key="dish.id || index">
              <div class="dish-item" @click="!loading && $router.push(`/student/dishes/${dish.id}`)">
                <el-skeleton :loading="loading" animated>
                  <template #template>
                    <el-skeleton-item variant="image" style="height: 120px" />
                    <div style="padding: 10px">
                      <el-skeleton-item variant="h3" style="width: 80%; margin-bottom: 5px" />
                      <el-skeleton-item variant="text" style="width: 60%; margin-bottom: 5px" />
                      <el-skeleton-item variant="text" style="width: 40%" />
                    </div>
                  </template>
                  <template #default>
                    <el-image :src="dish.image || '/default-dish.jpg'" fit="cover" class="dish-image" />
                    <div class="dish-info">
                      <p class="dish-name">{{ dish.name }}</p>
                      <el-rate v-model="dish.rating" disabled :colors="['#F7BA2A', '#F7BA2A', '#FF9900']" size="small" />
                      <span class="price">¥{{ dish.price }}</span>
                    </div>
                  </template>
                </el-skeleton>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>为你推荐</span>
              <el-button text @click="$router.push('/student/recommendations')">查看更多</el-button>
            </div>
          </template>
          <el-row :gutter="15">
            <el-col :span="8" v-for="(dish, index) in (loading ? [1,2,3] : recommendDishes)" :key="dish.id || index">
              <div class="dish-item" @click="!loading && $router.push(`/student/dishes/${dish.id}`)">
                <el-skeleton :loading="loading" animated>
                  <template #template>
                    <el-skeleton-item variant="image" style="height: 120px" />
                    <div style="padding: 10px">
                      <el-skeleton-item variant="h3" style="width: 80%; margin-bottom: 5px" />
                      <el-skeleton-item variant="text" style="width: 60%; margin-bottom: 5px" />
                      <el-skeleton-item variant="text" style="width: 40%" />
                    </div>
                  </template>
                  <template #default>
                    <el-image :src="dish.image || '/default-dish.jpg'" fit="cover" class="dish-image" />
                    <div class="dish-info">
                      <p class="dish-name">{{ dish.name }}</p>
                      <el-rate v-model="dish.rating" disabled :colors="['#F7BA2A', '#F7BA2A', '#FF9900']" size="small" />
                      <span class="price">¥{{ dish.price }}</span>
                    </div>
                  </template>
                </el-skeleton>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="24">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>最新菜品</span>
              <el-button text @click="$router.push('/student/dishes')">查看更多</el-button>
            </div>
          </template>
          <el-row :gutter="15">
            <el-col :span="6" v-for="(dish, index) in (loading ? [1,2,3,4] : newDishes)" :key="dish.id || index">
              <div class="dish-item" @click="!loading && $router.push(`/student/dishes/${dish.id}`)">
                <el-skeleton :loading="loading" animated>
                  <template #template>
                    <el-skeleton-item variant="image" style="height: 120px" />
                    <div style="padding: 10px">
                      <el-skeleton-item variant="h3" style="width: 80%; margin-bottom: 5px" />
                      <el-skeleton-item variant="text" style="width: 60%; margin-bottom: 5px" />
                      <el-skeleton-item variant="text" style="width: 40%" />
                    </div>
                  </template>
                  <template #default>
                    <el-image :src="dish.image || '/default-dish.jpg'" fit="cover" class="dish-image" />
                    <div class="dish-info">
                      <p class="dish-name">{{ dish.name }}</p>
                      <p class="canteen">{{ dish.canteenName }}</p>
                      <span class="price">¥{{ dish.price }}</span>
                    </div>
                  </template>
                </el-skeleton>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { getHotDishes, getNewDishes } from '@/api/recommend'
import { getRecommendations } from '@/api/recommend'

const userStore = useUserStore()
const hotDishes = ref([])
const recommendDishes = ref([])
const newDishes = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [hotRes, recommendRes, newRes] = await Promise.all([
      getHotDishes(),
      getRecommendations(),
      getNewDishes()
    ])
    hotDishes.value = hotRes.data?.slice(0, 3) || []
    recommendDishes.value = recommendRes.data?.slice(0, 3) || []
    newDishes.value = newRes.data?.slice(0, 4) || []
  } catch (error) {
    console.error('Failed to load dishes:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.welcome-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.welcome-card h2 {
  margin: 0 0 10px 0;
}

.welcome-card p {
  margin: 0;
  opacity: 0.9;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dish-item {
  cursor: pointer;
  margin-bottom: 15px;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;
}

.dish-item:hover {
  transform: translateY(-5px);
}

.dish-image {
  width: 100%;
  height: 120px;
}

.dish-info {
  padding: 10px;
  background: #fff;
}

.dish-name {
  margin: 0 0 5px 0;
  font-weight: bold;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.canteen {
  margin: 0 0 5px 0;
  font-size: 12px;
  color: #909399;
}

.price {
  display: block;
  color: #f56c6c;
  font-weight: bold;
  margin-top: 5px;
}
</style>
