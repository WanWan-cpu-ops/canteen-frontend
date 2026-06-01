<template>
  <div class="dish-detail" v-loading="loading">
    <el-card v-if="dish">
      <el-row :gutter="30">
        <el-col :span="10">
          <el-image :src="dish.image || '/default-dish.jpg'" fit="cover" class="main-image" />
        </el-col>
        <el-col :span="14">
          <h1 class="dish-title">{{ dish.name }}</h1>
          <el-tag type="info">{{ dish.canteenName }}</el-tag>
          <el-tag type="success" style="margin-left: 10px">{{ dish.categoryName }}</el-tag>
          
          <div class="info-section">
            <p class="price">¥{{ dish.price }}</p>
            <div class="rating-section">
              <el-rate v-model="dish.rating" disabled :colors="['#F7BA2A', '#F7BA2A', '#FF9900']" />
              <span class="rating-score">{{ dish.rating }}</span>
              <span class="review-count">({{ dish.reviewCount }} 条评价)</span>
            </div>
            <p class="description">{{ dish.description || '暂无描述' }}</p>
          </div>

          <div class="action-section">
            <el-button
              :type="isFavorite ? 'warning' : 'primary'"
              size="large"
              @click="toggleFavorite"
            >
              <el-icon><star v-if="isFavorite" /><star-filled v-else /></el-icon>
              {{ isFavorite ? '已收藏' : '收藏' }}
            </el-button>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <el-card style="margin-top: 20px">
      <template #header>
        <div class="review-header">
          <span>发表评价</span>
        </div>
      </template>
      <el-form :model="reviewForm" :rules="reviewRules" ref="reviewFormRef">
        <el-form-item label="评分" prop="rating">
          <el-rate v-model="reviewForm.rating" :texts="['很差', '较差', '一般', '较好', '很好']" show-text />
        </el-form-item>
        <el-form-item label="评价内容" prop="content">
          <el-input
            v-model="reviewForm.content"
            type="textarea"
            :rows="4"
            placeholder="分享你对这道菜品的看法..."
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitReview" :loading="submitting">提交评价</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card style="margin-top: 20px">
      <template #header>
        <div class="review-header">
          <span>全部评价 ({{ reviews.length }})</span>
          <el-select v-model="reviewSort" @change="loadReviews" style="width: 150px">
            <el-option label="最新" value="newest" />
            <el-option label="最高分" value="highest" />
            <el-option label="最低分" value="lowest" />
          </el-select>
        </div>
      </template>

      <div v-for="review in reviews" :key="review.id" class="review-item">
        <div class="review-header-info">
          <el-avatar :size="40">{{ review.username?.charAt(0) }}</el-avatar>
          <div class="user-info">
            <span class="username">{{ review.username }}</span>
            <span class="review-time">{{ review.createdAt }}</span>
          </div>
          <el-rate v-model="review.rating" disabled :colors="['#F7BA2A', '#F7BA2A', '#FF9900']" />
        </div>
        <p class="review-content">{{ review.content }}</p>
        <div class="review-actions" v-if="review.userId === userStore.userInfo?.id">
          <el-button type="danger" size="small" text @click="deleteReview(review.id)">删除</el-button>
        </div>
      </div>

      <el-empty v-if="reviews.length === 0" description="暂无评价，快来抢沙发吧" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getDishDetail } from '@/api/dish'
import { getReviews, createReview, deleteReview as deleteReviewApi } from '@/api/review'
import { addFavorite, removeFavorite, checkFavorite } from '@/api/favorite'
import { useUserStore } from '@/stores/user'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const userStore = useUserStore()
const dish = ref(null)
const reviews = ref([])
const isFavorite = ref(false)
const loading = ref(false)
const submitting = ref(false)
const reviewSort = ref('newest')
const reviewFormRef = ref(null)

const reviewForm = reactive({
  rating: 5,
  content: ''
})

const reviewRules = {
  rating: [{ required: true, message: '请评分', trigger: 'change' }],
  content: [
    { required: true, message: '请输入评价内容', trigger: 'blur' },
    { min: 10, message: '评价内容至少 10 个字符', trigger: 'blur' }
  ]
}

const loadDishDetail = async () => {
  loading.value = true
  try {
    const res = await getDishDetail(route.params.id)
    dish.value = res.data
  } catch (error) {
    ElMessage.error('加载菜品详情失败')
  } finally {
    loading.value = false
  }
}

const loadReviews = async () => {
  try {
    const res = await getReviews({
      dishId: route.params.id,
      sort: reviewSort.value
    })
    reviews.value = res.data || []
  } catch (error) {
    console.error('Failed to load reviews:', error)
  }
}

const loadFavoriteStatus = async () => {
  if (userStore.isLoggedIn) {
    try {
      const res = await checkFavorite(route.params.id)
      isFavorite.value = res.data
    } catch (error) {
      console.error('Failed to check favorite:', error)
    }
  }
}

const toggleFavorite = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    return
  }

  try {
    if (isFavorite.value) {
      await removeFavorite(route.params.id)
      isFavorite.value = false
      ElMessage.success('已取消收藏')
    } else {
      await addFavorite(route.params.id)
      isFavorite.value = true
      ElMessage.success('收藏成功')
    }
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const submitReview = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    return
  }

  const valid = await reviewFormRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    await createReview({
      dishId: route.params.id,
      rating: reviewForm.rating,
      content: reviewForm.content
    })
    ElMessage.success('评价成功')
    reviewForm.content = ''
    reviewForm.rating = 5
    loadReviews()
    loadDishDetail()
  } catch (error) {
    ElMessage.error('评价失败')
  } finally {
    submitting.value = false
  }
}

const deleteReview = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这条评价吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteReviewApi(id)
    ElMessage.success('删除成功')
    loadReviews()
    loadDishDetail()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

onMounted(() => {
  loadDishDetail()
  loadReviews()
  loadFavoriteStatus()
})
</script>

<style scoped>
.dish-detail {
  max-width: 1200px;
  margin: 0 auto;
}

.main-image {
  width: 100%;
  height: 400px;
  border-radius: 8px;
}

.dish-title {
  margin: 0 0 15px 0;
  font-size: 28px;
}

.info-section {
  margin-top: 20px;
}

.price {
  font-size: 32px;
  color: #f56c6c;
  font-weight: bold;
  margin: 0 0 15px 0;
}

.rating-section {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.rating-score {
  margin-left: 10px;
  font-size: 20px;
  font-weight: bold;
  color: #f7ba2a;
}

.review-count {
  margin-left: 10px;
  color: #909399;
}

.description {
  color: #606266;
  line-height: 1.6;
}

.action-section {
  margin-top: 30px;
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.review-item {
  padding: 20px 0;
  border-bottom: 1px solid #ebeef5;
}

.review-item:last-child {
  border-bottom: none;
}

.review-header-info {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.user-info {
  margin-left: 15px;
  flex: 1;
}

.username {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
}

.review-time {
  font-size: 12px;
  color: #909399;
}

.review-content {
  margin: 10px 0;
  line-height: 1.6;
  color: #606266;
}

.review-actions {
  text-align: right;
}
</style>
