import {
  mockUsers,
  mockCanteens,
  mockCategories,
  mockDishes,
  mockReviews,
  mockFavorites,
  mockDashboardStats,
  mockDishRanking,
  mockReviewTrend,
  mockCanteenComparison
} from './data'

let nextDishId = 21
let nextReviewId = 13
let nextFavoriteId = 7

function createResponse(data, message = 'success') {
  return {
    code: 200,
    message,
    data
  }
}

function createErrorResponse(message, code = 400) {
  return {
    code,
    message,
    data: null
  }
}

function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function getToken() {
  return typeof window !== 'undefined' ? localStorage.getItem('token') : null
}

function getUserFromToken() {
  const token = getToken()
  if (!token) return null
  try {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  } catch {
    return null
  }
}

export async function mockInterceptor(config) {
  const { url, method, data, params } = config
  const baseUrl = '/api'
  
  const path = url.replace(baseUrl, '')
  
  await delay(200 + Math.random() * 300)

  try {
    const result = await handleRequest(path, method, data, params)
    return Promise.resolve(result)
  } catch (error) {
    return Promise.reject({
      response: { data: error }
    })
  }
}

async function handleRequest(path, method, data, params) {
  // Auth 模块
  if (path === '/auth/login' && method === 'post') {
    const user = mockUsers.find(u => u.username === data.username && u.password === data.password)
    if (!user) {
      throw createErrorResponse('用户名或密码错误', 401)
    }
    const { password, ...userWithoutPassword } = user
    return createResponse({
      token: `mock-token-${user.id}-${Date.now()}`,
      user: userWithoutPassword
    })
  }

  if (path === '/auth/register' && method === 'post') {
    const exists = mockUsers.find(u => u.username === data.username)
    if (exists) {
      throw createErrorResponse('用户名已存在', 400)
    }
    const newUser = {
      id: mockUsers.length + 1,
      username: data.username,
      email: data.email,
      phone: '',
      password: data.password,
      role: 'student',
      reviewCount: 0,
      favoriteCount: 0,
      avgRating: 0,
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    }
    mockUsers.push(newUser)
    return createResponse(null, '注册成功')
  }

  if (path === '/auth/profile' && method === 'get') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const mockUser = mockUsers.find(u => u.id === user.id)
    if (!mockUser) {
      throw createErrorResponse('用户不存在', 404)
    }
    const { password, ...userWithoutPassword } = mockUser
    return createResponse(userWithoutPassword)
  }

  if (path === '/auth/profile' && method === 'put') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const mockUser = mockUsers.find(u => u.id === user.id)
    if (mockUser) {
      Object.assign(mockUser, data)
    }
    return createResponse(null, '更新成功')
  }

  // Dishes 模块
  if (path === '/dishes' && method === 'get') {
    let result = [...mockDishes]

    if (params.search) {
      result = result.filter(d => d.name.includes(params.search))
    }
    if (params.canteenId) {
      result = result.filter(d => d.canteenId === parseInt(params.canteenId))
    }
    if (params.categoryId) {
      result = result.filter(d => d.categoryId === parseInt(params.categoryId))
    }
    if (params.minPrice !== null && params.minPrice !== undefined) {
      result = result.filter(d => d.price >= parseFloat(params.minPrice))
    }
    if (params.maxPrice !== null && params.maxPrice !== undefined) {
      result = result.filter(d => d.price <= parseFloat(params.maxPrice))
    }

    switch (params.sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'price_asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
    }

    const currentUser = getUserFromToken()
    if (currentUser) {
      result = result.map(dish => ({
        ...dish,
        isFavorite: mockFavorites.some(f => f.userId === currentUser.id && f.dishId === dish.id)
      }))
    }

    const page = parseInt(params.page) || 1
    const pageSize = parseInt(params.pageSize) || 12
    const total = result.length
    const list = result.slice((page - 1) * pageSize, page * pageSize)

    return createResponse({ list, total, page, pageSize })
  }

  if (path.startsWith('/dishes/') && method === 'get' && !path.includes('categories') && !path.includes('canteens')) {
    const id = parseInt(path.split('/')[2])
    const dish = mockDishes.find(d => d.id === id)
    if (!dish) {
      throw createErrorResponse('菜品不存在', 404)
    }
    const currentUser = getUserFromToken()
    return createResponse({
      ...dish,
      isFavorite: currentUser ? mockFavorites.some(f => f.userId === currentUser.id && f.dishId === dish.id) : false
    })
  }

  if (path === '/dishes' && method === 'post') {
    const user = getUserFromToken()
    if (!user || user.role !== 'admin') {
      throw createErrorResponse('权限不足', 403)
    }
    const newDish = {
      id: nextDishId++,
      ...data,
      rating: 0,
      reviewCount: 0,
      status: data.status !== undefined ? data.status : 1,
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    }
    const canteen = mockCanteens.find(c => c.id === data.canteenId)
    const category = mockCategories.find(c => c.id === data.categoryId)
    newDish.canteenName = canteen?.name || ''
    newDish.categoryName = category?.name || ''
    mockDishes.push(newDish)
    return createResponse({ id: newDish.id }, '创建成功')
  }

  if (path.startsWith('/dishes/') && method === 'put') {
    const user = getUserFromToken()
    if (!user || user.role !== 'admin') {
      throw createErrorResponse('权限不足', 403)
    }
    const id = parseInt(path.split('/')[2])
    const dish = mockDishes.find(d => d.id === id)
    if (!dish) {
      throw createErrorResponse('菜品不存在', 404)
    }
    Object.assign(dish, data)
    return createResponse(null, '更新成功')
  }

  if (path.startsWith('/dishes/') && method === 'delete') {
    const user = getUserFromToken()
    if (!user || user.role !== 'admin') {
      throw createErrorResponse('权限不足', 403)
    }
    const id = parseInt(path.split('/')[2])
    const index = mockDishes.findIndex(d => d.id === id)
    if (index === -1) {
      throw createErrorResponse('菜品不存在', 404)
    }
    mockDishes.splice(index, 1)
    return createResponse(null, '删除成功')
  }

  if (path === '/dishes/categories' && method === 'get') {
    return createResponse(mockCategories)
  }

  if (path === '/dishes/canteens' && method === 'get') {
    return createResponse(mockCanteens)
  }

  // Reviews 模块
  if (path === '/reviews' && method === 'get') {
    let result = mockReviews.filter(r => r.dishId === parseInt(params.dishId))
    
    switch (params.sort) {
      case 'highest':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'lowest':
        result.sort((a, b) => a.rating - b.rating)
        break
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
    
    return createResponse(result)
  }

  if (path === '/reviews' && method === 'post') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const newReview = {
      id: nextReviewId++,
      userId: user.id,
      username: user.username,
      dishId: data.dishId,
      dishName: mockDishes.find(d => d.id === data.dishId)?.name || '',
      rating: data.rating,
      content: data.content,
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    }
    mockReviews.push(newReview)
    
    const dish = mockDishes.find(d => d.id === data.dishId)
    if (dish) {
      const dishReviews = mockReviews.filter(r => r.dishId === dish.id)
      dish.reviewCount = dishReviews.length
      dish.rating = dishReviews.reduce((sum, r) => sum + r.rating, 0) / dishReviews.length
    }
    
    return createResponse({ id: newReview.id }, '评价成功')
  }

  if (path.startsWith('/reviews/') && method === 'put') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const id = parseInt(path.split('/')[2])
    const review = mockReviews.find(r => r.id === id)
    if (!review) {
      throw createErrorResponse('评价不存在', 404)
    }
    if (review.userId !== user.id) {
      throw createErrorResponse('无权修改他人评价', 403)
    }
    Object.assign(review, data)
    return createResponse(null, '更新成功')
  }

  if (path.startsWith('/reviews/') && method === 'delete') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const id = parseInt(path.split('/')[2])
    const index = mockReviews.findIndex(r => r.id === id)
    if (index === -1) {
      throw createErrorResponse('评价不存在', 404)
    }
    if (mockReviews[index].userId !== user.id) {
      throw createErrorResponse('无权删除他人评价', 403)
    }
    mockReviews.splice(index, 1)
    return createResponse(null, '删除成功')
  }

  if (path.startsWith('/reviews/stats/') && method === 'get') {
    const dishId = parseInt(path.split('/')[3])
    const dishReviews = mockReviews.filter(r => r.dishId === dishId)
    
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    dishReviews.forEach(r => {
      distribution[r.rating]++
    })
    
    return createResponse({
      averageRating: dishReviews.length > 0 ? dishReviews.reduce((sum, r) => sum + r.rating, 0) / dishReviews.length : 0,
      totalReviews: dishReviews.length,
      ratingDistribution: distribution
    })
  }

  // Favorites 模块
  if (path === '/favorites' && method === 'get') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const userFavorites = mockFavorites.filter(f => f.userId === user.id)
    const result = userFavorites.map(f => {
      const dish = mockDishes.find(d => d.id === f.dishId)
      return {
        ...dish,
        favoritedAt: f.favoritedAt
      }
    })
    return createResponse(result)
  }

  if (path === '/favorites' && method === 'post') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const exists = mockFavorites.find(f => f.userId === user.id && f.dishId === data.dishId)
    if (exists) {
      throw createErrorResponse('已收藏该菜品', 400)
    }
    mockFavorites.push({
      id: nextFavoriteId++,
      userId: user.id,
      dishId: data.dishId,
      favoritedAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    })
    return createResponse(null, '收藏成功')
  }

  if (path.startsWith('/favorites/') && method === 'delete') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const dishId = parseInt(path.split('/')[2])
    const index = mockFavorites.findIndex(f => f.userId === user.id && f.dishId === dishId)
    if (index === -1) {
      throw createErrorResponse('收藏不存在', 404)
    }
    mockFavorites.splice(index, 1)
    return createResponse(null, '取消收藏成功')
  }

  if (path.startsWith('/favorites/check/') && method === 'get') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const dishId = parseInt(path.split('/')[3])
    const isFavorite = mockFavorites.some(f => f.userId === user.id && f.dishId === dishId)
    return createResponse(isFavorite)
  }

  // Recommendations 模块
  if (path === '/recommendations/personal' && method === 'get') {
    const user = getUserFromToken()
    if (!user) {
      throw createErrorResponse('未登录', 401)
    }
    const userReviews = mockReviews.filter(r => r.userId === user.id)
    const userFavDishIds = mockFavorites.filter(f => f.userId === user.id).map(f => f.dishId)
    
    const reviewedDishIds = userReviews.map(r => r.dishId)
    const recommendations = mockDishes
      .filter(d => !reviewedDishIds.includes(d.id))
      .map(d => ({
        ...d,
        matchRate: Math.floor(70 + Math.random() * 25)
      }))
      .sort((a, b) => b.matchRate - a.matchRate)
      .slice(0, 8)
    
    return createResponse(recommendations)
  }

  if (path === '/recommendations/hot' && method === 'get') {
    const result = [...mockDishes]
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 10)
    return createResponse(result)
  }

  if (path === '/recommendations/new' && method === 'get') {
    const result = [...mockDishes]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10)
    return createResponse(result)
  }

  // Admin 模块
  if (path === '/admin/dashboard/stats' && method === 'get') {
    return createResponse(mockDashboardStats)
  }

  if (path === '/admin/dashboard/dish-ranking' && method === 'get') {
    const limit = parseInt(params.limit) || 10
    return createResponse(mockDishRanking.slice(0, limit))
  }

  if (path === '/admin/dashboard/review-trend' && method === 'get') {
    const days = parseInt(params.days) || 30
    return createResponse(mockReviewTrend.slice(-days))
  }

  if (path === '/admin/dashboard/canteen-comparison' && method === 'get') {
    return createResponse(mockCanteenComparison)
  }

  if (path === '/admin/reviews' && method === 'get') {
    let result = [...mockReviews]
    
    if (params.dishName) {
      result = result.filter(r => r.dishName.includes(params.dishName))
    }
    if (params.username) {
      result = result.filter(r => r.username.includes(params.username))
    }
    if (params.rating) {
      result = result.filter(r => r.rating === parseInt(params.rating))
    }
    
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    
    const page = parseInt(params.page) || 1
    const pageSize = parseInt(params.pageSize) || 10
    const total = result.length
    const list = result.slice((page - 1) * pageSize, page * pageSize)
    
    return createResponse({ list, total, page, pageSize })
  }

  if (path.startsWith('/admin/reviews/') && method === 'delete') {
    const user = getUserFromToken()
    if (!user || user.role !== 'admin') {
      throw createErrorResponse('权限不足', 403)
    }
    const id = parseInt(path.split('/')[3])
    const index = mockReviews.findIndex(r => r.id === id)
    if (index === -1) {
      throw createErrorResponse('评价不存在', 404)
    }
    mockReviews.splice(index, 1)
    return createResponse(null, '删除成功')
  }

  throw createErrorResponse('接口不存在', 404)
}
