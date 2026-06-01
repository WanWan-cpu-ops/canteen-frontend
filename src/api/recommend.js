import request from '@/utils/request'

export function getRecommendations() {
  return request({
    url: '/recommendations/personal',
    method: 'get'
  })
}

export function getHotDishes() {
  return request({
    url: '/recommendations/hot',
    method: 'get'
  })
}

export function getNewDishes() {
  return request({
    url: '/recommendations/new',
    method: 'get'
  })
}
