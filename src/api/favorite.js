import request from '@/utils/request'

export function getFavorites() {
  return request({
    url: '/favorites',
    method: 'get'
  })
}

export function addFavorite(dishId) {
  return request({
    url: '/favorites',
    method: 'post',
    data: { dishId }
  })
}

export function removeFavorite(dishId) {
  return request({
    url: `/favorites/${dishId}`,
    method: 'delete'
  })
}

export function checkFavorite(dishId) {
  return request({
    url: `/favorites/check/${dishId}`,
    method: 'get'
  })
}
