import request from '@/utils/request'

export function getDishes(params) {
  return request({
    url: '/dishes',
    method: 'get',
    params
  })
}

export function getDishDetail(id) {
  return request({
    url: `/dishes/${id}`,
    method: 'get'
  })
}

export function createDish(data) {
  return request({
    url: '/dishes',
    method: 'post',
    data
  })
}

export function updateDish(id, data) {
  return request({
    url: `/dishes/${id}`,
    method: 'put',
    data
  })
}

export function deleteDish(id) {
  return request({
    url: `/dishes/${id}`,
    method: 'delete'
  })
}

export function getCategories() {
  return request({
    url: '/dishes/categories',
    method: 'get'
  })
}

export function getCanteens() {
  return request({
    url: '/dishes/canteens',
    method: 'get'
  })
}
