# 校园食堂菜品评分与推荐系统 - API 接口文档

## 文档说明

- **基础路径**: `/api`
- **数据格式**: JSON
- **认证方式**: Bearer Token (JWT)
- **架构说明**: 前端、后端、数据库、大数据四层完全独立，前端仅通过 RESTful API 与后端交互

## 通用响应格式

### 成功响应
```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

### 错误响应
```json
{
  "code": 400,
  "message": "错误描述",
  "data": null
}
```

### 分页响应格式
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

---

## 1. 认证模块 (Auth)

### 1.1 用户登录

**接口地址**: `POST /api/auth/login`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |
| password | string | 是 | 密码 |

**请求示例**:
```json
{
  "username": "student001",
  "password": "123456"
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "student001",
      "email": "student001@school.edu.cn",
      "role": "student",
      "phone": "13800138000"
    }
  }
}
```

---

### 1.2 用户注册

**接口地址**: `POST /api/auth/register`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 (3-20字符) |
| email | string | 是 | 邮箱地址 |
| password | string | 是 | 密码 (至少6字符) |

**请求示例**:
```json
{
  "username": "newstudent",
  "email": "newstudent@school.edu.cn",
  "password": "password123"
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "注册成功",
  "data": null
}
```

---

### 1.3 获取用户信息

**接口地址**: `GET /api/auth/profile`

**请求头**: `Authorization: Bearer {token}`

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "username": "student001",
    "email": "student001@school.edu.cn",
    "phone": "13800138000",
    "role": "student",
    "reviewCount": 15,
    "favoriteCount": 8,
    "avgRating": 4.2
  }
}
```

---

### 1.4 更新用户信息

**接口地址**: `PUT /api/auth/profile`

**请求头**: `Authorization: Bearer {token}`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| email | string | 是 | 邮箱地址 |
| phone | string | 否 | 手机号 |

**请求示例**:
```json
{
  "email": "newemail@school.edu.cn",
  "phone": "13900139000"
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

---

## 2. 菜品模块 (Dishes)

### 2.1 获取菜品列表

**接口地址**: `GET /api/dishes`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| page | integer | 否 | 页码，默认1 |
| pageSize | integer | 否 | 每页数量，默认12 |
| search | string | 否 | 搜索关键词 |
| canteenId | integer | 否 | 食堂ID筛选 |
| categoryId | integer | 否 | 分类ID筛选 |
| sortBy | string | 否 | 排序方式: default/rating/price_asc/price_desc/newest |
| minPrice | number | 否 | 最低价格 |
| maxPrice | number | 否 | 最高价格 |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "name": "红烧肉",
        "canteenId": 1,
        "canteenName": "第一食堂",
        "categoryId": 1,
        "categoryName": "荤菜",
        "price": 15.00,
        "image": "https://example.com/images/hongshaorou.jpg",
        "description": "经典家常菜",
        "rating": 4.5,
        "reviewCount": 128,
        "isFavorite": false,
        "status": 1,
        "createdAt": "2024-01-15 10:30:00"
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 12
  }
}
```

---

### 2.2 获取菜品详情

**接口地址**: `GET /api/dishes/{id}`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | integer | 是 | 菜品ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "name": "红烧肉",
    "canteenId": 1,
    "canteenName": "第一食堂",
    "categoryId": 1,
    "categoryName": "荤菜",
    "price": 15.00,
    "image": "https://example.com/images/hongshaorou.jpg",
    "description": "经典家常菜，选用优质五花肉，慢火炖制",
    "rating": 4.5,
    "reviewCount": 128,
    "isFavorite": false,
    "status": 1,
    "createdAt": "2024-01-15 10:30:00",
    "updatedAt": "2024-01-20 14:20:00"
  }
}
```

---

### 2.3 创建菜品 (管理员)

**接口地址**: `POST /api/dishes`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | string | 是 | 菜品名称 |
| canteenId | integer | 是 | 所属食堂ID |
| categoryId | integer | 是 | 分类ID |
| price | number | 是 | 价格 |
| image | string | 否 | 图片URL |
| description | string | 否 | 菜品描述 |
| status | integer | 否 | 状态: 1上架/0下架，默认1 |

**请求示例**:
```json
{
  "name": "糖醋排骨",
  "canteenId": 1,
  "categoryId": 1,
  "price": 18.00,
  "image": "https://example.com/images/tangcuPaigu.jpg",
  "description": "酸甜可口，外酥里嫩",
  "status": 1
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "创建成功",
  "data": {
    "id": 101
  }
}
```

---

### 2.4 更新菜品 (管理员)

**接口地址**: `PUT /api/dishes/{id}`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | integer | 是 | 菜品ID |

**请求参数**: 同创建菜品

**响应示例**:
```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

---

### 2.5 删除菜品 (管理员)

**接口地址**: `DELETE /api/dishes/{id}`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | integer | 是 | 菜品ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

---

### 2.6 获取分类列表

**接口地址**: `GET /api/dishes/categories`

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    { "id": 1, "name": "荤菜" },
    { "id": 2, "name": "素菜" },
    { "id": 3, "name": "汤类" },
    { "id": 4, "name": "主食" },
    { "id": 5, "name": "饮品" }
  ]
}
```

---

### 2.7 获取食堂列表

**接口地址**: `GET /api/dishes/canteens`

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    { "id": 1, "name": "第一食堂" },
    { "id": 2, "name": "第二食堂" },
    { "id": 3, "name": "清真食堂" }
  ]
}
```

---

## 3. 评价模块 (Reviews)

### 3.1 获取评价列表

**接口地址**: `GET /api/reviews`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| dishId | integer | 是 | 菜品ID |
| sort | string | 否 | 排序: newest/highest/lowest |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "userId": 1,
      "username": "student001",
      "dishId": 1,
      "rating": 5,
      "content": "非常好吃，味道很棒！",
      "createdAt": "2024-01-20 12:30:00"
    }
  ]
}
```

---

### 3.2 创建评价

**接口地址**: `POST /api/reviews`

**请求头**: `Authorization: Bearer {token}`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| dishId | integer | 是 | 菜品ID |
| rating | integer | 是 | 评分 (1-5) |
| content | string | 是 | 评价内容 (至少10字符) |

**请求示例**:
```json
{
  "dishId": 1,
  "rating": 5,
  "content": "非常好吃，味道很棒！分量也很足，推荐！"
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "评价成功",
  "data": {
    "id": 1001
  }
}
```

---

### 3.3 更新评价

**接口地址**: `PUT /api/reviews/{id}`

**请求头**: `Authorization: Bearer {token}`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | integer | 是 | 评价ID |

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| rating | integer | 是 | 评分 (1-5) |
| content | string | 是 | 评价内容 |

**响应示例**:
```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

---

### 3.4 删除评价

**接口地址**: `DELETE /api/reviews/{id}`

**请求头**: `Authorization: Bearer {token}`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | integer | 是 | 评价ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

---

### 3.5 获取评价统计

**接口地址**: `GET /api/reviews/stats/{dishId}`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| dishId | integer | 是 | 菜品ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "averageRating": 4.5,
    "totalReviews": 128,
    "ratingDistribution": {
      "5": 80,
      "4": 30,
      "3": 10,
      "2": 5,
      "1": 3
    }
  }
}
```

---

## 4. 收藏模块 (Favorites)

### 4.1 获取收藏列表

**接口地址**: `GET /api/favorites`

**请求头**: `Authorization: Bearer {token}`

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "红烧肉",
      "canteenName": "第一食堂",
      "price": 15.00,
      "image": "https://example.com/images/hongshaorou.jpg",
      "rating": 4.5,
      "favoritedAt": "2024-01-20 10:00:00"
    }
  ]
}
```

---

### 4.2 添加收藏

**接口地址**: `POST /api/favorites`

**请求头**: `Authorization: Bearer {token}`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| dishId | integer | 是 | 菜品ID |

**请求示例**:
```json
{
  "dishId": 1
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "收藏成功",
  "data": null
}
```

---

### 4.3 取消收藏

**接口地址**: `DELETE /api/favorites/{dishId}`

**请求头**: `Authorization: Bearer {token}`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| dishId | integer | 是 | 菜品ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "取消收藏成功",
  "data": null
}
```

---

### 4.4 检查收藏状态

**接口地址**: `GET /api/favorites/check/{dishId}`

**请求头**: `Authorization: Bearer {token}`

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| dishId | integer | 是 | 菜品ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": true
}
```

---

## 5. 推荐模块 (Recommendations)

### 5.1 获取个性化推荐

**接口地址**: `GET /api/recommendations/personal`

**请求头**: `Authorization: Bearer {token}`

**说明**: 基于用户历史评分和收藏记录，通过大数据推荐算法生成

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "红烧肉",
      "canteenName": "第一食堂",
      "price": 15.00,
      "image": "https://example.com/images/hongshaorou.jpg",
      "rating": 4.5,
      "matchRate": 95
    }
  ]
}
```

---

### 5.2 获取热门菜品

**接口地址**: `GET /api/recommendations/hot`

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "红烧肉",
      "canteenName": "第一食堂",
      "price": 15.00,
      "image": "https://example.com/images/hongshaorou.jpg",
      "rating": 4.5,
      "reviewCount": 128
    }
  ]
}
```

---

### 5.3 获取最新菜品

**接口地址**: `GET /api/recommendations/new`

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 101,
      "name": "糖醋排骨",
      "canteenName": "第一食堂",
      "price": 18.00,
      "image": "https://example.com/images/tangcuPaigu.jpg",
      "rating": 0,
      "createdAt": "2024-01-20 10:00:00"
    }
  ]
}
```

---

## 6. 管理模块 (Admin)

### 6.1 获取数据看板统计

**接口地址**: `GET /api/admin/dashboard/stats`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "totalDishes": 156,
    "totalReviews": 2340,
    "totalUsers": 1200,
    "avgRating": 4.2
  }
}
```

---

### 6.2 获取菜品排行

**接口地址**: `GET /api/admin/dashboard/dish-ranking`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| limit | integer | 否 | 返回数量，默认10 |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "红烧肉",
      "rating": 4.8,
      "reviewCount": 256
    }
  ]
}
```

---

### 6.3 获取评价趋势

**接口地址**: `GET /api/admin/dashboard/review-trend`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| days | integer | 否 | 天数，默认30 |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "date": "2024-01-01",
      "count": 45
    },
    {
      "date": "2024-01-02",
      "count": 52
    }
  ]
}
```

---

### 6.4 获取食堂对比数据

**接口地址**: `GET /api/admin/dashboard/canteen-comparison`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "第一食堂",
      "dishCount": 80,
      "reviewCount": 1200,
      "avgRating": 4.3
    },
    {
      "id": 2,
      "name": "第二食堂",
      "dishCount": 65,
      "reviewCount": 980,
      "avgRating": 4.1
    }
  ]
}
```

---

### 6.5 获取评价列表 (管理员)

**接口地址**: `GET /api/admin/reviews`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| page | integer | 否 | 页码，默认1 |
| pageSize | integer | 否 | 每页数量，默认10 |
| dishName | string | 否 | 菜品名称搜索 |
| username | string | 否 | 用户名搜索 |
| rating | integer | 否 | 评分筛选 (1-5) |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "userId": 1,
        "username": "student001",
        "dishId": 1,
        "dishName": "红烧肉",
        "rating": 5,
        "content": "非常好吃！",
        "createdAt": "2024-01-20 12:30:00"
      }
    ],
    "total": 2340,
    "page": 1,
    "pageSize": 10
  }
}
```

---

### 6.6 删除评价 (管理员)

**接口地址**: `DELETE /api/admin/reviews/{id}`

**请求头**: `Authorization: Bearer {token}` (需要管理员权限)

**路径参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | integer | 是 | 评价ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

---

## 7. 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未认证或认证失效 |
| 403 | 权限不足 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 8. 数据模型

### 8.1 用户 (User)
```typescript
interface User {
  id: number
  username: string
  email: string
  phone?: string
  role: 'student' | 'admin'
  reviewCount?: number
  favoriteCount?: number
  avgRating?: number
  createdAt: string
  updatedAt: string
}
```

### 8.2 菜品 (Dish)
```typescript
interface Dish {
  id: number
  name: string
  canteenId: number
  canteenName: string
  categoryId: number
  categoryName: string
  price: number
  image?: string
  description?: string
  rating: number
  reviewCount: number
  isFavorite?: boolean
  status: 0 | 1
  createdAt: string
  updatedAt: string
}
```

### 8.3 评价 (Review)
```typescript
interface Review {
  id: number
  userId: number
  username: string
  dishId: number
  dishName?: string
  rating: number
  content: string
  createdAt: string
}
```

### 8.4 收藏 (Favorite)
```typescript
interface Favorite {
  id: number
  dishId: number
  userId: number
  favoritedAt: string
}
```

### 8.5 食堂 (Canteen)
```typescript
interface Canteen {
  id: number
  name: string
  location?: string
}
```

### 8.6 分类 (Category)
```typescript
interface Category {
  id: number
  name: string
}
```

---

## 9. 接口预留说明

以下接口为大数据推荐系统预留，后端需对接大数据服务：

- `GET /api/recommendations/personal` - 个性化推荐（基于协同过滤/内容推荐算法）
- `GET /api/recommendations/hot` - 热门菜品（基于评价数据统计）
- `GET /api/recommendations/new` - 最新菜品

大数据服务应提供：
1. 用户行为数据采集接口
2. 推荐模型训练接口
3. 推荐结果查询接口

后端服务负责将大数据推荐结果转换为前端所需的 JSON 格式。

---

## 10. 部署说明

### 10.1 前端部署
```bash
# 构建生产版本
npm run build

# 输出目录
dist/
```

### 10.2 接口代理配置
生产环境需配置 Nginx 反向代理：
```nginx
location /api {
    proxy_pass http://backend-server:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

### 10.3 架构说明
```
前端 (Vue3) → Nginx → 后端 API (RESTful) → 数据库 (MySQL/PostgreSQL)
                                    ↓
                              大数据服务 (Spark/Hadoop)
```

四层物理隔离，前端仅通过 HTTP/HTTPS 请求后端 API 接口。
