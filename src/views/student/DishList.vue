<template>
  <div class="dish-list">
    <el-card>
      <template #header>
        <div class="filter-header">
          <span>菜品浏览</span>
          <el-input
            v-model="searchQuery"
            placeholder="搜索菜品名称"
            style="width: 300px"
            clearable
            @clear="loadDishes"
            @keyup.enter="loadDishes"
          >
            <template #append>
              <el-button @click="loadDishes">
                <el-icon><search /></el-icon>
              </el-button>
            </template>
          </el-input>
        </div>
      </template>

      <el-form :inline="true" class="filter-form">
        <el-form-item label="食堂">
          <el-select v-model="filters.canteenId" placeholder="全部食堂" clearable @change="loadDishes">
            <el-option
              v-for="canteen in canteens"
              :key="canteen.id"
              :label="canteen.name"
              :value="canteen.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="filters.categoryId" placeholder="全部分类" clearable @change="loadDishes">
            <el-option
              v-for="category in categories"
              :key="category.id"
              :label="category.name"
              :value="category.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序">
          <el-select v-model="filters.sortBy" @change="loadDishes">
            <el-option label="综合排序" value="default" />
            <el-option label="评分最高" value="rating" />
            <el-option label="价格最低" value="price_asc" />
            <el-option label="价格最高" value="price_desc" />
            <el-option label="最新上架" value="newest" />
          </el-select>
        </el-form-item>
        <el-form-item label="价格区间">
          <el-input-number v-model="filters.minPrice" :min="0" :precision="2" placeholder="最低" style="width: 120px" />
          <span style="margin: 0 10px">-</span>
          <el-input-number v-model="filters.maxPrice" :min="0" :precision="2" placeholder="最高" style="width: 120px" />
          <el-button type="primary" @click="loadDishes" style="margin-left: 10px">确定</el-button>
        </el-form-item>
      </el-form>

      <div style="margin-top: 20px">
        <DishCardGrid :items="dishes" :loading="loading" :skeleton-count="8" :show-empty="false">
          <template #default="{ item: dish, loading: isLoading }">
            <DishCard 
              :dish="dish" 
              :loading="isLoading" 
              :show-favorite="true"
              @click="handleDishClick"
              @toggle-favorite="toggleFavorite"
            />
          </template>
        </DishCardGrid>
        <el-empty v-if="dishes.length === 0 && !loading" description="暂无菜品数据" />
      </div>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        :page-sizes="[12, 24, 36]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="loadDishes"
        @current-change="loadDishes"
        style="margin-top: 20px; justify-content: center"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getDishes, getCategories, getCanteens } from '@/api/dish'
import { addFavorite, removeFavorite, checkFavorite } from '@/api/favorite'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import DishCard from '@/components/DishCard.vue'
import DishCardGrid from '@/components/DishCardGrid.vue'

const router = useRouter()
const userStore = useUserStore()
const dishes = ref([])
const categories = ref([])
const canteens = ref([])
const loading = ref(true)
const searchQuery = ref('')

const filters = reactive({
  canteenId: '',
  categoryId: '',
  sortBy: 'default',
  minPrice: null,
  maxPrice: null
})

const pagination = reactive({
  page: 1,
  pageSize: 12,
  total: 0
})

const loadDishes = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      pageSize: pagination.pageSize,
      search: searchQuery.value,
      ...filters
    }
    const res = await getDishes(params)
    dishes.value = res.data.list || []
    pagination.total = res.data.total || 0
  } catch (error) {
    ElMessage.error('加载菜品失败')
  } finally {
    loading.value = false
  }
}

const loadFilters = async () => {
  try {
    const [catRes, canRes] = await Promise.all([getCategories(), getCanteens()])
    categories.value = catRes.data || []
    canteens.value = canRes.data || []
  } catch (error) {
    console.error('Failed to load filters:', error)
  }
}

const handleDishClick = (dish) => {
  router.push(`/student/dishes/${dish.id}`)
}

const toggleFavorite = async (dish) => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    return
  }

  try {
    if (dish.isFavorite) {
      await removeFavorite(dish.id)
      dish.isFavorite = false
      ElMessage.success('已取消收藏')
    } else {
      await addFavorite(dish.id)
      dish.isFavorite = true
      ElMessage.success('收藏成功')
    }
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

onMounted(() => {
  loadFilters()
  loadDishes()
})
</script>

<style scoped>
.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filter-form {
  margin-bottom: 0;
}
</style>
