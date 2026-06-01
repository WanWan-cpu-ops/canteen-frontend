export const mockUsers = [
  {
    id: 1,
    username: 'student001',
    email: 'student001@school.edu.cn',
    phone: '13800138001',
    password: '123456',
    role: 'student',
    reviewCount: 15,
    favoriteCount: 8,
    avgRating: 4.2,
    createdAt: '2024-01-10 08:00:00'
  },
  {
    id: 2,
    username: 'student002',
    email: 'student002@school.edu.cn',
    phone: '13800138002',
    password: '123456',
    role: 'student',
    reviewCount: 23,
    favoriteCount: 12,
    avgRating: 4.5,
    createdAt: '2024-01-11 09:00:00'
  },
  {
    id: 3,
    username: 'admin',
    email: 'admin@school.edu.cn',
    phone: '13900139000',
    password: 'admin123',
    role: 'admin',
    reviewCount: 0,
    favoriteCount: 0,
    avgRating: 0,
    createdAt: '2024-01-01 00:00:00'
  }
]

export const mockCanteens = [
  { id: 1, name: '第一食堂', location: '教学楼A区' },
  { id: 2, name: '第二食堂', location: '教学楼B区' },
  { id: 3, name: '清真食堂', location: '生活区' }
]

export const mockCategories = [
  { id: 1, name: '荤菜' },
  { id: 2, name: '素菜' },
  { id: 3, name: '汤类' },
  { id: 4, name: '主食' },
  { id: 5, name: '饮品' },
  { id: 6, name: '小吃' }
]

export const mockDishes = [
  {
    id: 1,
    name: '红烧肉',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 1,
    categoryName: '荤菜',
    price: 15.00,
    image: '',
    description: '经典家常菜，选用优质五花肉，慢火炖制，入口即化',
    rating: 4.5,
    reviewCount: 128,
    status: 1,
    createdAt: '2024-01-15 10:30:00'
  },
  {
    id: 2,
    name: '糖醋排骨',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 1,
    categoryName: '荤菜',
    price: 18.00,
    image: '',
    description: '酸甜可口，外酥里嫩，深受学生喜爱',
    rating: 4.7,
    reviewCount: 96,
    status: 1,
    createdAt: '2024-01-15 11:00:00'
  },
  {
    id: 3,
    name: '宫保鸡丁',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 1,
    categoryName: '荤菜',
    price: 14.00,
    image: '',
    description: '川菜经典，鸡肉鲜嫩，花生酥脆',
    rating: 4.3,
    reviewCount: 85,
    status: 1,
    createdAt: '2024-01-16 09:00:00'
  },
  {
    id: 4,
    name: '清炒时蔬',
    canteenId: 2,
    canteenName: '第二食堂',
    categoryId: 2,
    categoryName: '素菜',
    price: 8.00,
    image: '',
    description: '新鲜时令蔬菜，清淡健康',
    rating: 4.0,
    reviewCount: 62,
    status: 1,
    createdAt: '2024-01-16 10:00:00'
  },
  {
    id: 5,
    name: '番茄蛋汤',
    canteenId: 2,
    canteenName: '第二食堂',
    categoryId: 3,
    categoryName: '汤类',
    price: 5.00,
    image: '',
    description: '酸甜开胃，营养丰富',
    rating: 4.2,
    reviewCount: 78,
    status: 1,
    createdAt: '2024-01-17 08:30:00'
  },
  {
    id: 6,
    name: '扬州炒饭',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 4,
    categoryName: '主食',
    price: 10.00,
    image: '',
    description: '粒粒分明，配料丰富',
    rating: 4.4,
    reviewCount: 112,
    status: 1,
    createdAt: '2024-01-17 09:00:00'
  },
  {
    id: 7,
    name: '麻婆豆腐',
    canteenId: 2,
    canteenName: '第二食堂',
    categoryId: 2,
    categoryName: '素菜',
    price: 9.00,
    image: '',
    description: '麻辣鲜香，下饭神器',
    rating: 4.6,
    reviewCount: 145,
    status: 1,
    createdAt: '2024-01-18 10:00:00'
  },
  {
    id: 8,
    name: '可乐鸡翅',
    canteenId: 3,
    canteenName: '清真食堂',
    categoryId: 1,
    categoryName: '荤菜',
    price: 16.00,
    image: '',
    description: '甜咸适中，鸡翅嫩滑',
    rating: 4.8,
    reviewCount: 167,
    status: 1,
    createdAt: '2024-01-18 11:00:00'
  },
  {
    id: 9,
    name: '酸辣土豆丝',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 2,
    categoryName: '素菜',
    price: 7.00,
    image: '',
    description: '酸辣爽脆，开胃小菜',
    rating: 4.1,
    reviewCount: 93,
    status: 1,
    createdAt: '2024-01-19 09:30:00'
  },
  {
    id: 10,
    name: '紫菜蛋花汤',
    canteenId: 3,
    canteenName: '清真食堂',
    categoryId: 3,
    categoryName: '汤类',
    price: 4.00,
    image: '',
    description: '清淡鲜美，餐前必备',
    rating: 3.9,
    reviewCount: 56,
    status: 1,
    createdAt: '2024-01-19 10:00:00'
  },
  {
    id: 11,
    name: '回锅肉',
    canteenId: 2,
    canteenName: '第二食堂',
    categoryId: 1,
    categoryName: '荤菜',
    price: 15.00,
    image: '',
    description: '川菜经典，肥而不腻',
    rating: 4.5,
    reviewCount: 108,
    status: 1,
    createdAt: '2024-01-20 09:00:00'
  },
  {
    id: 12,
    name: '干煸四季豆',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 2,
    categoryName: '素菜',
    price: 8.00,
    image: '',
    description: '干香入味，口感丰富',
    rating: 4.2,
    reviewCount: 71,
    status: 1,
    createdAt: '2024-01-20 10:30:00'
  },
  {
    id: 13,
    name: '豆浆',
    canteenId: 3,
    canteenName: '清真食堂',
    categoryId: 5,
    categoryName: '饮品',
    price: 2.00,
    image: '',
    description: '现磨豆浆，营养健康',
    rating: 4.0,
    reviewCount: 89,
    status: 1,
    createdAt: '2024-01-21 07:00:00'
  },
  {
    id: 14,
    name: '包子',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 6,
    categoryName: '小吃',
    price: 1.50,
    image: '',
    description: '皮薄馅大，早餐首选',
    rating: 4.3,
    reviewCount: 156,
    status: 1,
    createdAt: '2024-01-21 07:30:00'
  },
  {
    id: 15,
    name: '红烧鱼',
    canteenId: 2,
    canteenName: '第二食堂',
    categoryId: 1,
    categoryName: '荤菜',
    price: 20.00,
    image: '',
    description: '鲜嫩多汁，营养丰富',
    rating: 4.6,
    reviewCount: 92,
    status: 1,
    createdAt: '2024-01-22 10:00:00'
  },
  {
    id: 16,
    name: '地三鲜',
    canteenId: 3,
    canteenName: '清真食堂',
    categoryId: 2,
    categoryName: '素菜',
    price: 10.00,
    image: '',
    description: '东北名菜，土豆茄子青椒',
    rating: 4.4,
    reviewCount: 78,
    status: 1,
    createdAt: '2024-01-22 11:00:00'
  },
  {
    id: 17,
    name: '馒头',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 4,
    categoryName: '主食',
    price: 1.00,
    image: '',
    description: '松软可口，主食必备',
    rating: 3.8,
    reviewCount: 134,
    status: 1,
    createdAt: '2024-01-23 07:00:00'
  },
  {
    id: 18,
    name: '酸菜鱼',
    canteenId: 2,
    canteenName: '第二食堂',
    categoryId: 1,
    categoryName: '荤菜',
    price: 22.00,
    image: '',
    description: '酸辣开胃，鱼肉鲜嫩',
    rating: 4.7,
    reviewCount: 186,
    status: 1,
    createdAt: '2024-01-23 10:30:00'
  },
  {
    id: 19,
    name: '凉拌黄瓜',
    canteenId: 1,
    canteenName: '第一食堂',
    categoryId: 2,
    categoryName: '素菜',
    price: 5.00,
    image: '',
    description: '清爽解腻，夏日必备',
    rating: 4.0,
    reviewCount: 67,
    status: 1,
    createdAt: '2024-01-24 09:00:00'
  },
  {
    id: 20,
    name: '奶茶',
    canteenId: 3,
    canteenName: '清真食堂',
    categoryId: 5,
    categoryName: '饮品',
    price: 6.00,
    image: '',
    description: '香甜顺滑，下午茶首选',
    rating: 4.2,
    reviewCount: 145,
    status: 1,
    createdAt: '2024-01-24 10:00:00'
  }
]

export const mockReviews = [
  {
    id: 1,
    userId: 1,
    username: 'student001',
    dishId: 1,
    dishName: '红烧肉',
    rating: 5,
    content: '非常好吃，味道很棒！分量也很足，推荐！',
    createdAt: '2024-01-20 12:30:00'
  },
  {
    id: 2,
    userId: 2,
    username: 'student002',
    dishId: 1,
    dishName: '红烧肉',
    rating: 4,
    content: '味道不错，就是有点咸了',
    createdAt: '2024-01-20 13:00:00'
  },
  {
    id: 3,
    userId: 1,
    username: 'student001',
    dishId: 2,
    dishName: '糖醋排骨',
    rating: 5,
    content: '酸甜适中，排骨很嫩，每次必点！',
    createdAt: '2024-01-21 11:30:00'
  },
  {
    id: 4,
    userId: 2,
    username: 'student002',
    dishId: 8,
    dishName: '可乐鸡翅',
    rating: 5,
    content: '超级好吃！鸡翅入味，可乐的甜味刚刚好',
    createdAt: '2024-01-21 12:00:00'
  },
  {
    id: 5,
    userId: 1,
    username: 'student001',
    dishId: 7,
    dishName: '麻婆豆腐',
    rating: 4,
    content: '麻辣味道很正宗，就是豆腐有点少',
    createdAt: '2024-01-22 12:30:00'
  },
  {
    id: 6,
    userId: 2,
    username: 'student002',
    dishId: 18,
    dishName: '酸菜鱼',
    rating: 5,
    content: '鱼肉很新鲜，酸菜味道棒，汤都能喝三碗！',
    createdAt: '2024-01-22 13:00:00'
  },
  {
    id: 7,
    userId: 1,
    username: 'student001',
    dishId: 6,
    dishName: '扬州炒饭',
    rating: 4,
    content: '配料丰富，米饭粒粒分明，性价比很高',
    createdAt: '2024-01-23 12:00:00'
  },
  {
    id: 8,
    userId: 2,
    username: 'student002',
    dishId: 15,
    dishName: '红烧鱼',
    rating: 5,
    content: '鱼肉鲜嫩，酱汁浓郁，非常下饭',
    createdAt: '2024-01-23 12:30:00'
  },
  {
    id: 9,
    userId: 1,
    username: 'student001',
    dishId: 3,
    dishName: '宫保鸡丁',
    rating: 4,
    content: '鸡肉很嫩，花生也很脆，就是辣度有点高',
    createdAt: '2024-01-24 11:30:00'
  },
  {
    id: 10,
    userId: 2,
    username: 'student002',
    dishId: 11,
    dishName: '回锅肉',
    rating: 5,
    content: '肥而不腻，蒜苗很香，川菜爱好者必点',
    createdAt: '2024-01-24 12:00:00'
  },
  {
    id: 11,
    userId: 1,
    username: 'student001',
    dishId: 14,
    dishName: '包子',
    rating: 4,
    content: '皮薄馅大，早餐吃两个刚刚好',
    createdAt: '2024-01-25 07:30:00'
  },
  {
    id: 12,
    userId: 2,
    username: 'student002',
    dishId: 20,
    dishName: '奶茶',
    rating: 4,
    content: '甜度适中，不会太腻，下午来一杯很舒服',
    createdAt: '2024-01-25 15:00:00'
  }
]

export const mockFavorites = [
  { id: 1, userId: 1, dishId: 1, favoritedAt: '2024-01-20 10:00:00' },
  { id: 2, userId: 1, dishId: 2, favoritedAt: '2024-01-21 11:00:00' },
  { id: 3, userId: 1, dishId: 8, favoritedAt: '2024-01-21 12:30:00' },
  { id: 4, userId: 1, dishId: 18, favoritedAt: '2024-01-22 13:00:00' },
  { id: 5, userId: 2, dishId: 1, favoritedAt: '2024-01-20 14:00:00' },
  { id: 6, userId: 2, dishId: 7, favoritedAt: '2024-01-22 10:00:00' }
]

export const mockDashboardStats = {
  totalDishes: 156,
  totalReviews: 2340,
  totalUsers: 1200,
  avgRating: 4.2
}

export const mockDishRanking = [
  { id: 8, name: '可乐鸡翅', rating: 4.8, reviewCount: 167 },
  { id: 18, name: '酸菜鱼', rating: 4.7, reviewCount: 186 },
  { id: 2, name: '糖醋排骨', rating: 4.7, reviewCount: 96 },
  { id: 7, name: '麻婆豆腐', rating: 4.6, reviewCount: 145 },
  { id: 15, name: '红烧鱼', rating: 4.6, reviewCount: 92 },
  { id: 1, name: '红烧肉', rating: 4.5, reviewCount: 128 },
  { id: 11, name: '回锅肉', rating: 4.5, reviewCount: 108 },
  { id: 6, name: '扬州炒饭', rating: 4.4, reviewCount: 112 },
  { id: 16, name: '地三鲜', rating: 4.4, reviewCount: 78 },
  { id: 3, name: '宫保鸡丁', rating: 4.3, reviewCount: 85 }
]

export const mockReviewTrend = [
  { date: '2024-01-01', count: 45 },
  { date: '2024-01-02', count: 52 },
  { date: '2024-01-03', count: 48 },
  { date: '2024-01-04', count: 61 },
  { date: '2024-01-05', count: 55 },
  { date: '2024-01-06', count: 42 },
  { date: '2024-01-07', count: 38 },
  { date: '2024-01-08', count: 67 },
  { date: '2024-01-09', count: 72 },
  { date: '2024-01-10', count: 58 },
  { date: '2024-01-11', count: 63 },
  { date: '2024-01-12', count: 51 },
  { date: '2024-01-13', count: 44 },
  { date: '2024-01-14', count: 39 },
  { date: '2024-01-15', count: 78 },
  { date: '2024-01-16', count: 82 },
  { date: '2024-01-17', count: 69 },
  { date: '2024-01-18', count: 75 },
  { date: '2024-01-19', count: 66 },
  { date: '2024-01-20', count: 58 },
  { date: '2024-01-21', count: 52 },
  { date: '2024-01-22', count: 89 },
  { date: '2024-01-23', count: 95 },
  { date: '2024-01-24', count: 87 },
  { date: '2024-01-25', count: 76 },
  { date: '2024-01-26', count: 68 },
  { date: '2024-01-27', count: 54 },
  { date: '2024-01-28', count: 92 },
  { date: '2024-01-29', count: 105 },
  { date: '2024-01-30', count: 98 }
]

export const mockCanteenComparison = [
  {
    id: 1,
    name: '第一食堂',
    dishCount: 80,
    reviewCount: 1200,
    avgRating: 4.3
  },
  {
    id: 2,
    name: '第二食堂',
    dishCount: 65,
    reviewCount: 980,
    avgRating: 4.1
  },
  {
    id: 3,
    name: '清真食堂',
    dishCount: 45,
    reviewCount: 560,
    avgRating: 4.4
  }
]
