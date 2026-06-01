<template>
  <el-container class="student-layout">
    <el-header class="header">
      <div class="header-content">
        <h1 class="logo" @click="$router.push('/student/home')">食堂评分系统</h1>
        <el-menu
          :default-active="$route.path"
          mode="horizontal"
          :ellipsis="false"
          router
          class="nav-menu"
        >
          <el-menu-item index="/student/home">首页</el-menu-item>
          <el-menu-item index="/student/dishes">菜品浏览</el-menu-item>
          <el-menu-item index="/student/recommendations">个性化推荐</el-menu-item>
          <el-menu-item index="/student/favorites">我的收藏</el-menu-item>
        </el-menu>
        <div class="user-info">
          <el-dropdown @command="handleCommand">
            <span class="user-name">
              {{ userStore.userInfo?.username || '用户' }}
              <el-icon><arrow-down /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </el-header>
    <el-main class="main-content" :style="{ width: containerWidth + 'px' }">
      <router-view />
    </el-main>
  </el-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const containerWidth = ref(1200)

const calculateWidth = () => {
  const CARD_WIDTH = 280
  const GAP = 20
  const MIN_COLUMNS = 2
  const MAX_COLUMNS = 10
  const MAX_CONTAINER_WIDTH = 2000
  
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

const handleCommand = (command) => {
  if (command === 'logout') {
    userStore.logout()
    router.push('/login')
  } else if (command === 'profile') {
    router.push('/student/profile')
  }
}
</script>

<style scoped>
.student-layout {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.header {
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 0;
}

.header-content {
  display: flex;
  align-items: center;
  height: 60px;
  padding: 0 20px;
}

.logo {
  font-size: 20px;
  color: #409eff;
  margin: 0 20px 0 0;
  cursor: pointer;
  white-space: nowrap;
}

.nav-menu {
  flex: 1;
  border-bottom: none;
}

.user-info {
  margin-left: 20px;
}

.user-name {
  cursor: pointer;
  color: #606266;
  display: flex;
  align-items: center;
  gap: 5px;
}

.main-content {
  margin: 20px auto;
  padding: 0;
}
</style>
