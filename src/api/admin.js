import request from '@/utils/request'

export function getDashboardStats() {
  return request({
    url: '/admin/dashboard/stats',
    method: 'get'
  })
}

export function getDishRanking(params) {
  return request({
    url: '/admin/dashboard/dish-ranking',
    method: 'get',
    params
  })
}

export function getReviewTrend(params) {
  return request({
    url: '/admin/dashboard/review-trend',
    method: 'get',
    params
  })
}

export function getCanteenComparison() {
  return request({
    url: '/admin/dashboard/canteen-comparison',
    method: 'get'
  })
}

export function getAllReviews(params) {
  return request({
    url: '/admin/reviews',
    method: 'get',
    params
  })
}

export function deleteReviewByAdmin(id) {
  return request({
    url: `/admin/reviews/${id}`,
    method: 'delete'
  })
}
