# 规划案例库微信小程序 — 设计文档

## 概述

- **项目名称**：规划案例库（Planning Case Library）
- **类型**：微信小程序
- **用户群体**：城乡规划专业学生
- **模式**：开放式共享，任何人都可以浏览和上传案例
- **技术栈**：uni-app + 微信云开发

## 核心功能

1. **案例浏览** — 多级分类筛选（规划类型 > 尺度 > 课程知识点），关键词搜索，案例列表展示
2. **案例详情** — 名称、类型标签、简介描述、图片展示，支持点赞/收藏/评论
3. **案例上传** — 用户上传案例，填写名称、分类标签、描述、图片
4. **个人中心** — 查看我上传的、我收藏的、我的评论
5. **互动功能** — 点赞、收藏、评论

## 页面结构

| 页面 | 路由 | 说明 |
|------|------|------|
| 案例广场 | pages/index/index | Tab 页，分类筛选 + 搜索 + 案例卡片列表 |
| 案例详情 | pages/detail/detail | 案例完整信息，含点赞/收藏/评论操作 |
| 上传案例 | pages/upload/upload | 表单页：名称、分类选择器、描述、图片上传 |
| 个人中心 | pages/profile/profile | Tab 页，统计数字 + 我的上传/收藏列表入口 |

## 云数据库设计

### cases 集合

| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 自动生成 |
| name | string | 案例名称 |
| tags | array[string] | 分类标签（多级） |
| description | string | 简介描述 |
| images | array[string] | 图片云存储 fileID 列表 |
| authorId | string | 上传者 openid |
| authorName | string | 上传者昵称 |
| createTime | date | 创建时间 |
| likeCount | number | 点赞数（冗余字段） |
| collectCount | number | 收藏数（冗余字段） |

### comments 集合

| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 自动生成 |
| caseId | string | 关联案例 _id |
| userId | string | 评论者 openid |
| userName | string | 评论者昵称 |
| content | string | 评论内容 |
| createTime | date | 评论时间 |

### likes 集合

| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 自动生成 |
| caseId | string | 关联案例 _id |
| userId | string | 点赞者 openid |

### favorites 集合

| 字段 | 类型 | 说明 |
|------|------|------|
| _id | string | 自动生成 |
| caseId | string | 关联案例 _id |
| userId | string | 收藏者 openid |
| createTime | date | 收藏时间 |

## 分类体系

多级分类采用标签数组方案（tags），每个案例可打多个标签：

- **一级（规划类型）**：城市设计、交通规划、景观设计、乡村规划、国土空间规划、历史保护
- **二级（尺度）**：总体规划、详细规划、城市设计、建筑设计
- **三级（场景标记）**：滨水、山地、旧城更新、新区开发、TOD

用户新增案例时从预定义标签中选择，也可通过搜索自由查找例。

## 技术实现要点

- **框架**：uni-app (Vue 3)，使用 uni-ui 组件库
- **后端**：微信云开发（CloudBase），无需自建服务器
- **数据库**：云开发 JSON 数据库（文档型），数据的读权限设为"所有用户可读"，写权限需要登录
- **存储**：云存储存放案例图片
- **登录**：微信一键登录（`wx.getUserProfile` 或云函数免鉴权登录）
- **分类筛选**：前端从 cases 集合读取全量标签做本地筛选（数据量小时）/ 云数据库 where 查询（数据量大时）

## 不包含的内容（第一版不做）

- 用户头像/个人主页
- 审核/举报机制
- 编辑/修改已上传案例
- 管理员后台
- 数据统计/排行榜
- 分享海报生成

## 目录结构（预期）

```
planning-case-library/
├── pages/
│   ├── index/          # 案例广场
│   ├── detail/         # 案例详情
│   ├── upload/         # 上传案例
│   └── profile/        # 个人中心
├── components/         # 公用组件
│   ├── case-card/      # 案例卡片
│   └── tag-selector/   # 多级标签选择器
├── utils/
│   └── cloud.js        # 云开发初始化
├── static/             # 图标等静态资源
├── manifest.json
├── pages.json
└── App.vue
```

## 验证标准

- [ ] 案例广场能按标签筛选并展示案例列表
- [ ] 能搜索案例名称
- [ ] 能查看案例详情（名称、标签、描述、图片）
- [ ] 能上传新案例（含图片）
- [ ] 能点赞/取消点赞
- [ ] 能收藏/取消收藏
- [ ] 能发表评论
- [ ] 个人中心能查看我的上传和收藏
