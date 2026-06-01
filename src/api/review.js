import request from '@/utils/request'

export function getReviews(params) {
  return request({
    url: '/reviews',
    method: 'get',
    params
  })
}

export function createReview(data) {
  return request({
    url: '/reviews',
    method: 'post',
    data
  })
}

export function updateReview(id, data) {
  return request({
    url: `/reviews/${id}`,
    method: 'put',
    data
  })
}

export function deleteReview(id) {
  return request({
    url: `/reviews/${id}`,
    method: 'delete'
  })
}

export function getReviewStats(dishId) {
  return request({
    url: `/reviews/stats/${dishId}`,
    method: 'get'
  })
}
