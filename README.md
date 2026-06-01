# 校园食堂菜品评分与推荐系统

> 基于 Vue3 + Vite + Element Plus 构建的校园食堂菜品评分与推荐系统前端

## 项目简介

本系统旨在为校园师生提供一个便捷的食堂菜品评分与推荐平台，帮助学生发现优质菜品，帮助食堂了解菜品口碑，提升校园餐饮服务质量。

**核心特性：**
- 🎯 四层分离架构（前端、后端、数据库、大数据）
- 📱 响应式设计，支持多终端
- 🔐 JWT 身份认证与权限控制
- ⭐ 菜品评分与评价系统
- ❤️ 收藏功能
- 🤖 个性化推荐（预留大数据接口）
- 📊 管理员数据看板

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | 3.x | 前端框架 |
| Vite | 5.x | 构建工具 |
| Element Plus | 2.x | UI 组件库 |
| Vue Router | 4.x | 路由管理 |
| Pinia | 2.x | 状态管理 |
| Axios | 1.x | HTTP 请求 |
| ECharts | 5.x | 图表库 |
| SCSS | - | CSS 预处理器 |

## 项目架构

```
┌─────────────────────────────────────────────────────────────┐
│                        前端 (Vue3)                          │
│  • UI渲染 • 用户交互 • 路由控制 • 状态管理                   │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP/HTTPS
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      后端 API (RESTful)                     │
│  • 接口转发 • 身份认证 • 权限校验 • 业务逻辑                 │
└───────────────────────────┬─────────────────────────────────┘
                            │ SQL
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      数据库 (MySQL)                         │
│  • 数据存储 • 数据查询 • 事务管理                           │
└───────────────────────────┬─────────────────────────────────┘
                            │ 数据同步
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   大数据服务 (Spark/Hadoop)                  │
│  • 用户行为分析 • 推荐算法 • 数据挖掘                       │
└─────────────────────────────────────────────────────────────┘
```

**架构原则：**
- 四层物理隔离，独立部署
- 前端仅通过 RESTful API 与后端交互
- 禁止直连数据库、禁止嵌入后端代码
- 所有数据通过 HTTP 请求获取/提交

## 功能模块

### 学生端

| 页面 | 路由 | 功能 |
|------|------|------|
| 登录 | `/login` | 用户名密码登录 |
| 注册 | `/register` | 用户注册 |
| 首页 | `/student/home` | 个性化推荐 + 高分排行榜 |
| 菜品列表 | `/student/dishes` | 多条件筛选 + 模糊搜索 + 排序 |
| 菜品详情 | `/student/dishes/:id` | 1-5星评分 + 文字评价 + 收藏 |
| 收藏 | `/student/favorites` | 收藏管理 |
| 推荐 | `/student/recommendations` | 个性化推荐 |
| 个人中心 | `/student/profile` | 资料修改 |

### 管理员端

| 页面 | 路由 | 功能 |
|------|------|------|
| 数据看板 | `/admin/dashboard` | 统计图表 + 数据分析 |
| 菜品管理 | `/admin/dishes` | 新增/编辑/上下架/删除 |
| 评价管理 | `/admin/reviews` | 评价审核与删除 |

## 团队协作

### 首次拉取项目

```bash
# 克隆仓库
git clone https://github.com/WanWan-cpu-ops/canteen-frontend.git

# 进入项目目录
cd canteen-frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 日常开发流程

```bash
# 拉取最新代码
git pull origin main

# 创建新分支进行开发
git checkout -b feature/你的功能名

# 开发完成后提交代码
git add .
git commit -m "描述你的修改内容"

# 推送分支到远程
git push origin feature/你的功能名

# 在 GitHub 上创建 Pull Request 进行代码审查
```

### 分支命名规范

| 分支类型 | 命名格式 | 示例 |
|----------|----------|------|
| 功能开发 | `feature/功能名` | `feature/user-profile` |
| Bug修复 | `fix/问题描述` | `fix/login-error` |
| 紧急修复 | `hotfix/问题描述` | `hotfix/security-patch` |

### 提交信息规范

```
<类型>: <描述>

类型:
  feat     - 新功能
  fix      - Bug修复
  docs     - 文档更新
  style    - 代码格式调整（不影响功能）
  refactor - 代码重构
  test     - 测试相关
  chore    - 构建/工具变更
```

## 快速开始

### 环境要求

- Node.js >= 18.x
- npm >= 9.x
- Git >= 2.x

### 安装依赖

```bash
# 安装依赖
npm install
```

### 开发模式

```bash
# 默认端口 5173
npm run dev

# 指定端口
npm run dev -- --port 3000
```

访问：http://localhost:3000/

### 生产构建

```bash
# 构建生产版本
npm run build

# 构建预览
npm run preview
```

### 代码检查

```bash
# ESLint 检查
npm run lint

# 修复自动修复的问题
npm run lint:fix
```

## 环境配置

项目包含两个环境配置文件：

- `.env.development` - 开发环境（启用 Mock 数据）
- `.env.production` - 生产环境（对接真实后端）

### 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| VITE_BASE_API_URL | 后端 API 地址 | /api |
| VITE_USE_MOCK | 是否启用 Mock | true |

## API 接口文档

完整的 API 接口文档请查看 [API.md](./API.md)

## 测试数据

Mock 测试数据文件：
- `src/mock/data.js` - Mock 数据源（包含菜品、评价、用户等测试数据）
- `mock-data.json` - 独立测试数据文件（JSON 格式）

## 测试账号

| 角色 | 用户名 | 密码 | 说明 |
|------|--------|------|------|
| 学生 | student001 | 123456 | 测试账号1 |
| 学生 | student002 | 123456 | 测试账号2 |
| 管理员 | admin | admin123 | 管理员账号 |

## 部署说明

### 开发环境

```bash
# 确保已安装依赖
npm install

# 启动开发服务器（自动使用 Mock 数据）
npm run dev
```

### 生产环境

**1. 构建项目**
```bash
npm run build
```

**2. 配置 Nginx**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    # 前端路由重定向
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 代理
    location /api {
        proxy_pass http://backend-server:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

**3. 环境变量配置**

创建 `.env.production.local` 文件：
```env
VITE_BASE_API_URL=http://your-backend-api.com/api
VITE_USE_MOCK=false
```

### Docker 部署

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 项目结构

```
src/
├── api/              # API 接口封装
│   ├── auth.js       # 认证接口
│   ├── dish.js       # 菜品接口
│   ├── review.js     # 评价接口
│   ├── favorite.js   # 收藏接口
│   ├── recommend.js  # 推荐接口
│   └── admin.js      # 管理员接口
├── views/            # 页面组件
│   ├── auth/         # 登录注册
│   ├── student/      # 学生端页面
│   └── admin/        # 管理员页面
├── layouts/          # 布局组件
│   ├── StudentLayout.vue
│   └── AdminLayout.vue
├── components/       # 公共组件
│   ├── DishCard.vue      # 菜品卡片组件
│   └── DishCardGrid.vue  # 卡片网格布局组件
├── composables/      # 组合式函数
│   └── useFixedWidth.js  # 固定宽度计算
├── router/           # 路由配置
├── stores/           # 状态管理
├── mock/             # Mock 数据
├── utils/            # 工具函数
├── config/           # 配置文件
├── App.vue           # 根组件
└── main.js           # 入口文件
```

## 接口规范

### 统一响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

### 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未登录或Token过期 |
| 403 | 权限不足 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

## 开发规范

### 代码风格
- 使用 ES6+ 语法
- 使用 `const`/`let` 代替 `var`
- 组件命名使用 PascalCase
- 文件命名使用 kebab-case

### 组件开发规范
- 组件应职责单一
- 组件通信优先使用 props 和 emit
- 复杂逻辑使用 composables 抽离

### API 调用规范
- 所有 API 调用封装在 `src/api/` 目录
- 使用统一的请求拦截器处理 Token
- 错误处理统一在响应拦截器中处理

## License

MIT

---

**版本**: v1.0  
**最后更新**: 2024年1月  
**维护者**: Development Team
