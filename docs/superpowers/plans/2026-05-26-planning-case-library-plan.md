# 规划案例库微信小程序 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:subagent-driven-development (recommended) or superpowers-extended-cc:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an open planning case library WeChat mini program where students can browse, search, upload, and interact with urban/rural planning cases.

**Architecture:** uni-app (Vue 3 + Vite) compiles to WeChat mini program. WeChat Cloud Development provides database, storage, and authentication with zero server cost. Four pages (discovery, detail, upload, profile) + two shared components (case-card, tag-selector). Data flows through cloud DB directly from the client — no cloud functions needed for basic CRUD.

**Tech Stack:** uni-app (Vue 3, Vite), WeChat Cloud Development (CloudBase DB + Storage), uni-ui components

**Prerequisites:**
- WeChat Mini Program AppID (register at mp.weixin.qq.com)
- Cloud Development environment ID (enable in mini program console)
- WeChat DevTools installed

---

### Task 1: Initialize uni-app project and configure platform settings

**Goal:** Scaffold the uni-app project and configure all platform settings so the app compiles to WeChat mini program format.

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`
- Create: `manifest.json`, `pages.json`, `uni.scss`
- Create: `App.vue`, `main.js`
- Create: `static/` directory with placeholder tab icons

**Acceptance Criteria:**
- [ ] `npm install` completes without errors
- [ ] Project compiles to `dist/dev/mp-weixin/` with `npm run dev:mp-weixin`
- [ ] WeChat DevTools can open the compiled output
- [ ] pages.json defines 4 pages + tab bar with 2 tabs

**Verify:** `npm run dev:mp-weixin` → output appears in `dist/dev/mp-weixin/`

**Steps:**

- [ ] **Step 1: Create package.json**

```json
{
  "name": "planning-case-library",
  "version": "1.0.0",
  "scripts": {
    "dev:mp-weixin": "uni -p mp-weixin",
    "build:mp-weixin": "uni build -p mp-weixin"
  },
  "dependencies": {
    "vue": "^3.4.0",
    "@dcloudio/uni-app": "3.0.0-alpha-4010420250306001",
    "@dcloudio/uni-components": "3.0.0-alpha-4010420250306001",
    "@dcloudio/uni-mp-weixin": "3.0.0-alpha-4010420250306001",
    "@dcloudio/uni-ui": "^1.5.0"
  },
  "devDependencies": {
    "@dcloudio/uni-cli-shared": "3.0.0-alpha-4010420250306001",
    "@dcloudio/uni-helper-json": "*",
    "@dcloudio/vite-plugin-uni": "3.0.0-alpha-4010420250306001",
    "sass": "^1.70.0",
    "vite": "^5.4.0"
  }
}
```

- [ ] **Step 2: Create vite.config.js**

```js
import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig({
  plugins: [uni()]
})
```

- [ ] **Step 3: Create index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <script src="https://res.wx.qq.com/open/js/jweixin-1.6.0.js"></script>
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>
```

- [ ] **Step 4: Create manifest.json**

```json
{
  "name": "规划案例库",
  "appid": "__UNI__PLANNINGCASE",
  "description": "城乡规划案例共享平台",
  "versionName": "1.0.0",
  "versionCode": "100",
  "transformPx": false,
  "mp-weixin": {
    "appid": "YOUR_WECHAT_APPID",
    "setting": {
      "urlCheck": false,
      "es6": true,
      "postcss": true,
      "minified": true
    },
    "usingComponents": true,
    "cloudfunctionRoot": "cloudfunctions/"
  }
}
```

- [ ] **Step 5: Create pages.json**

```json
{
  "pages": [
    {
      "path": "pages/index/index",
      "style": { "navigationBarTitleText": "案例广场" }
    },
    {
      "path": "pages/detail/detail",
      "style": { "navigationBarTitleText": "案例详情" }
    },
    {
      "path": "pages/upload/upload",
      "style": { "navigationBarTitleText": "上传案例" }
    },
    {
      "path": "pages/profile/profile",
      "style": { "navigationBarTitleText": "个人中心" }
    }
  ],
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#2C7A4D",
    "backgroundColor": "#FFFFFF",
    "borderStyle": "black",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "案例广场",
        "iconPath": "static/tab-home.png",
        "selectedIconPath": "static/tab-home-active.png"
      },
      {
        "pagePath": "pages/profile/profile",
        "text": "个人中心",
        "iconPath": "static/tab-profile.png",
        "selectedIconPath": "static/tab-profile-active.png"
      }
    ]
  },
  "globalStyle": {
    "navigationBarTextStyle": "black",
    "navigationBarTitleText": "规划案例库",
    "navigationBarBackgroundColor": "#FFFFFF",
    "backgroundColor": "#F5F5F5"
  }
}
```

- [ ] **Step 6: Create App.vue**

```vue
<script setup>
import { onLaunch } from '@dcloudio/uni-app'

onLaunch(() => {
  console.log('规划案例库启动')
})
</script>

<style>
page {
  background-color: #F5F5F5;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
  font-size: 14px;
  color: #333;
}
</style>
```

- [ ] **Step 7: Create main.js**

```js
import { createSSRApp } from 'vue'
import App from './App.vue'

export function createApp() {
  const app = createSSRApp(App)
  return { app }
}
```

- [ ] **Step 8: Create uni.scss**

```scss
$uni-color-primary: #2C7A4D;
$uni-color-success: #4CAF50;
$uni-color-warning: #FF9800;
$uni-color-error: #F44336;
$uni-bg-color: #F5F5F5;
$uni-text-color: #333333;
$uni-text-color-grey: #999999;
```

- [ ] **Step 9: Create placeholder static files and install**

Create a simple `static/tab-home.png`, `static/tab-home-active.png`, `static/tab-profile.png`, `static/tab-profile-active.png` (use 1x1 pixel placeholder SVGs or download free icons).

```bash
cd C:/Users/ASUS/planning-case-library && npm install
```

- [ ] **Step 10: Verify compilation**

```bash
npm run dev:mp-weixin
```

Expected: dev server starts, output in `dist/dev/mp-weixin/`. Open WeChat DevTools, import the `dist/dev/mp-weixin/` directory as a project.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: initialize uni-app project with platform configuration"
```

---

### Task 2: Cloud development setup and data access layer

**Goal:** Create the cloud initialization module and all database CRUD helper functions.

**Files:**
- Create: `utils/cloud.js`

**Acceptance Criteria:**
- [ ] `initCloud()` initializes WeChat cloud environment
- [ ] All CRUD functions export correctly: `getCases`, `getCaseById`, `addCase`, `getComments`, `addComment`, `toggleLike`, `toggleFavorite`, `getMyUploads`, `getMyFavorites`, `checkLikeStatus`, `checkFavoriteStatus`

**Verify:** Import functions in a page and confirm no import/compile errors. Check that `wx.cloud` is called with the configured environment ID.

**Steps:**

- [ ] **Step 1: Create utils/cloud.js**

```js
const ENV_ID = 'YOUR_CLOUD_ENV_ID'

export function initCloud() {
  wx.cloud.init({
    env: ENV_ID,
    traceUser: true
  })
}

const db = wx.cloud.database()
const _ = db.command

export function getCases(query = {}) {
  const q = db.collection('cases')
  if (query.tag) {
    return q.where({ tags: _.in([query.tag]) }).orderBy('createTime', 'desc').limit(20).get()
  }
  if (query.search) {
    return q.where({
      name: db.RegExp({ regexp: query.search, options: 'i' })
    }).orderBy('createTime', 'desc').limit(20).get()
  }
  return q.orderBy('createTime', 'desc').limit(20).get()
}

export function getCaseById(id) {
  return db.collection('cases').doc(id).get()
}

export function addCase(data) {
  return db.collection('cases').add({
    data: {
      ...data,
      createTime: db.serverDate(),
      likeCount: 0,
      collectCount: 0
    }
  })
}

export function getComments(caseId) {
  return db.collection('comments')
    .where({ caseId })
    .orderBy('createTime', 'desc')
    .limit(50)
    .get()
}

export function addComment(data) {
  return db.collection('comments').add({
    data: {
      ...data,
      createTime: db.serverDate()
    }
  })
}

export async function toggleLike(caseId, userId) {
  const { total } = await db.collection('likes')
    .where({ caseId, userId })
    .count()
  if (total > 0) {
    await db.collection('likes').where({ caseId, userId }).remove()
    await db.collection('cases').doc(caseId).update({
      data: { likeCount: _.inc(-1) }
    })
    return false
  } else {
    await db.collection('likes').add({ data: { caseId, userId } })
    await db.collection('cases').doc(caseId).update({
      data: { likeCount: _.inc(1) }
    })
    return true
  }
}

export async function toggleFavorite(caseId, userId) {
  const { total } = await db.collection('favorites')
    .where({ caseId, userId })
    .count()
  if (total > 0) {
    await db.collection('favorites').where({ caseId, userId }).remove()
    await db.collection('cases').doc(caseId).update({
      data: { collectCount: _.inc(-1) }
    })
    return false
  } else {
    await db.collection('favorites').add({
      data: { caseId, userId, createTime: db.serverDate() }
    })
    await db.collection('cases').doc(caseId).update({
      data: { collectCount: _.inc(1) }
    })
    return true
  }
}

export function getMyUploads(userId) {
  return db.collection('cases')
    .where({ authorId: userId })
    .orderBy('createTime', 'desc')
    .get()
}

export function getMyFavorites(userId) {
  return db.collection('favorites')
    .where({ userId })
    .orderBy('createTime', 'desc')
    .get()
}

export async function checkLikeStatus(caseId, userId) {
  const { total } = await db.collection('likes')
    .where({ caseId, userId })
    .count()
  return total > 0
}

export async function checkFavoriteStatus(caseId, userId) {
  const { total } = await db.collection('favorites')
    .where({ caseId, userId })
    .count()
  return total > 0
}
```

- [ ] **Step 2: Verify compilation**

```bash
npm run dev:mp-weixin
```

Expected: project compiles cleanly with new `utils/cloud.js` file.

- [ ] **Step 3: Commit**

```bash
git add utils/cloud.js
git commit -m "feat: add cloud development data access layer"
```

---

### Task 3: Build shared UI components (case-card and tag-selector)

**Goal:** Create the two reusable components used across pages: case-card for displaying case previews, and tag-selector for multi-level tag filtering.

**Files:**
- Create: `components/case-card/case-card.vue`
- Create: `components/tag-selector/tag-selector.vue`

**Acceptance Criteria:**
- [ ] case-card shows name, first image thumbnail, tag chips, description preview, and like/collect counts
- [ ] case-card emits `click` event with case data
- [ ] tag-selector renders three-level tag groups (规划类型 / 尺度 / 场景)
- [ ] tag-selector emits `change` event with selected tags array

**Verify:** Import both components in a page; app compiles without errors. Visually confirm card layout and tag selector in WeChat DevTools.

**Steps:**

- [ ] **Step 1: Create components/case-card/case-card.vue**

```vue
<template>
  <view class="case-card" @click="$emit('click', item)">
    <image
      v-if="item.images && item.images.length"
      class="card-image"
      :src="item.images[0]"
      mode="aspectFill"
    />
    <view class="card-body">
      <view class="card-title">{{ item.name }}</view>
      <view class="card-tags" v-if="item.tags && item.tags.length">
        <text class="tag" v-for="tag in item.tags.slice(0, 3)" :key="tag">{{ tag }}</text>
      </view>
      <view class="card-desc">{{ item.description || '暂无简介' }}</view>
      <view class="card-footer">
        <view class="card-author">{{ item.authorName }}</view>
        <view class="card-stats">
          <text class="stat">❤ {{ item.likeCount || 0 }}</text>
          <text class="stat">☆ {{ item.collectCount || 0 }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
defineProps({
  item: { type: Object, required: true }
})
defineEmits(['click'])
</script>

<style scoped>
.case-card {
  background: #FFF;
  border-radius: 12rpx;
  margin: 0 24rpx 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.card-image {
  width: 100%;
  height: 320rpx;
  background: #E8E8E8;
}
.card-body {
  padding: 20rpx 24rpx;
}
.card-title {
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 12rpx;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8rpx;
  margin-bottom: 12rpx;
}
.tag {
  background: #E8F5E9;
  color: #2C7A4D;
  font-size: 22rpx;
  padding: 4rpx 14rpx;
  border-radius: 8rpx;
}
.card-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 16rpx;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-author {
  font-size: 24rpx;
  color: #999;
}
.card-stats {
  display: flex;
  gap: 20rpx;
}
.stat {
  font-size: 24rpx;
  color: #999;
}
</style>
```

- [ ] **Step 2: Create components/tag-selector/tag-selector.vue**

```vue
<template>
  <view class="tag-selector">
    <view class="tag-group" v-for="(group, index) in tagGroups" :key="index">
      <view class="tag-group-label">{{ group.label }}</view>
      <view class="tag-group-items">
        <text
          v-for="tag in group.tags"
          :key="tag"
          class="select-tag"
          :class="{ active: selectedTags.includes(tag) }"
          @click="toggleTag(tag)"
        >{{ tag }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  multiSelect: { type: Boolean, default: true }
})

const emit = defineEmits(['change'])

const selectedTags = ref([])

const tagGroups = [
  {
    label: '规划类型',
    tags: ['城市设计', '交通规划', '景观设计', '乡村规划', '国土空间规划', '历史保护']
  },
  {
    label: '空间尺度',
    tags: ['总体规划', '详细规划', '城市设计', '建筑设计']
  },
  {
    label: '场景特征',
    tags: ['滨水', '山地', '旧城更新', '新区开发', 'TOD']
  }
]

function toggleTag(tag) {
  const idx = selectedTags.value.indexOf(tag)
  if (idx > -1) {
    selectedTags.value.splice(idx, 1)
  } else {
    if (props.multiSelect) {
      selectedTags.value.push(tag)
    } else {
      selectedTags.value = [tag]
    }
  }
  emit('change', [...selectedTags.value])
}
</script>

<style scoped>
.tag-selector {
  padding: 20rpx 24rpx;
  background: #FFF;
}
.tag-group {
  margin-bottom: 16rpx;
}
.tag-group-label {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 10rpx;
}
.tag-group-items {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}
.select-tag {
  font-size: 26rpx;
  padding: 8rpx 24rpx;
  border-radius: 32rpx;
  background: #F5F5F5;
  color: #666;
  border: 2rpx solid transparent;
  transition: all 0.2s;
}
.select-tag.active {
  background: #E8F5E9;
  color: #2C7A4D;
  border-color: #2C7A4D;
}
</style>
```

- [ ] **Step 3: Verify compilation**

```bash
npm run dev:mp-weixin
```

Expected: project compiles cleanly with both new components.

- [ ] **Step 4: Commit**

```bash
git add components/
git commit -m "feat: add case-card and tag-selector components"
```

---

### Task 4: Build the case discovery page (案例广场)

**Goal:** Build the main tab page where users browse cases with category filtering and search.

**Files:**
- Create: `pages/index/index.vue`

**Acceptance Criteria:**
- [ ] Page shows search bar at top
- [ ] Tag-selector component visible for category filtering
- [ ] Case card list renders from cloud DB
- [ ] Clicking a card navigates to detail page with case ID
- [ ] Search input filters cases by name
- [ ] Pull-to-refresh reloads the list

**Verify:** Compile and run in WeChat DevTools. Search bar, tags, and case list render. Clicking a tag filters. Search works.

**Steps:**

- [ ] **Step 1: Create pages/index/index.vue**

```vue
<template>
  <view class="page">
    <view class="search-bar">
      <input
        class="search-input"
        v-model="searchText"
        placeholder="搜索案例名称..."
        confirm-type="search"
        @confirm="doSearch"
      />
    </view>

    <tag-selector @change="onTagsChange" />

    <scroll-view
      class="case-list"
      scroll-y
      refresher-enabled
      :refresher-triggered="refreshing"
      @refresherrefresh="onRefresh"
    >
      <case-card
        v-for="item in caseList"
        :key="item._id"
        :item="item"
        @click="goDetail"
      />
      <view v-if="caseList.length === 0 && !loading" class="empty">
        <text>暂无案例</text>
      </view>
      <view v-if="loading" class="loading">
        <text>加载中...</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { initCloud, getCases } from '@/utils/cloud'
import CaseCard from '@/components/case-card/case-card.vue'
import TagSelector from '@/components/tag-selector/tag-selector.vue'

initCloud()

const searchText = ref('')
const selectedTags = ref([])
const caseList = ref([])
const loading = ref(false)
const refreshing = ref(false)

onMounted(() => {
  loadCases()
})

async function loadCases() {
  loading.value = true
  try {
    const query = {}
    if (selectedTags.value.length > 0) {
      query.tag = selectedTags.value[0]
    }
    if (searchText.value) {
      query.search = searchText.value
    }
    const res = await getCases(query)
    caseList.value = res.data
  } catch (e) {
    console.error('加载案例失败', e)
  } finally {
    loading.value = false
  }
}

function onTagsChange(tags) {
  selectedTags.value = tags
  loadCases()
}

function doSearch() {
  loadCases()
}

async function onRefresh() {
  refreshing.value = true
  await loadCases()
  refreshing.value = false
}

function goDetail(item) {
  uni.navigateTo({ url: `/pages/detail/detail?id=${item._id}` })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #F5F5F5;
}
.search-bar {
  padding: 16rpx 24rpx;
  background: #FFF;
}
.search-input {
  height: 68rpx;
  background: #F5F5F5;
  border-radius: 34rpx;
  padding: 0 28rpx;
  font-size: 28rpx;
}
.case-list {
  padding-top: 20rpx;
}
.empty, .loading {
  text-align: center;
  padding: 80rpx 0;
  color: #999;
  font-size: 28rpx;
}
</style>
```

- [ ] **Step 2: Verify compilation**

```bash
npm run dev:mp-weixin
```

Expected: project compiles and index page renders with search bar + tag selector.

- [ ] **Step 3: Commit**

```bash
git add pages/index/
git commit -m "feat: add case discovery page with filter and search"
```

---

### Task 5: Build the case detail page

**Goal:** Build the detail page showing full case info with like, collect, and comment interactions.

**Files:**
- Create: `pages/detail/detail.vue`

**Acceptance Criteria:**
- [ ] Receives case ID via `onLoad` query parameter
- [ ] Loads and displays full case data (name, tags, description, images)
- [ ] Image swiper for multiple images
- [ ] Like button toggles — updates likeCount and button state
- [ ] Collect button toggles — updates collectCount and button state
- [ ] Comment input submits new comments
- [ ] Comment list renders below case info

**Verify:** Navigate from index to detail page. Case info renders. Like, collect, and comment all function.

**Steps:**

- [ ] **Step 1: Create pages/detail/detail.vue**

```vue
<template>
  <view class="page" v-if="caseInfo">
    <swiper v-if="caseInfo.images && caseInfo.images.length" class="swiper" indicator-dots>
      <swiper-item v-for="(img, idx) in caseInfo.images" :key="idx">
        <image :src="img" mode="aspectFill" class="swiper-image" />
      </swiper-item>
    </swiper>
    <view v-else class="no-image">
      <text>暂无图片</text>
    </view>

    <view class="info-section">
      <view class="case-name">{{ caseInfo.name }}</view>
      <view class="case-tags" v-if="caseInfo.tags">
        <text class="tag" v-for="tag in caseInfo.tags" :key="tag">{{ tag }}</text>
      </view>
      <view class="case-meta">
        <text>上传者：{{ caseInfo.authorName }}</text>
      </view>
      <view class="case-desc">{{ caseInfo.description }}</view>
    </view>

    <view class="actions">
      <view class="action-btn" :class="{ active: isLiked }" @click="handleLike">
        <text>{{ isLiked ? '❤' : '🤍' }} {{ caseInfo.likeCount || 0 }}</text>
      </view>
      <view class="action-btn" :class="{ active: isFavorited }" @click="handleFavorite">
        <text>{{ isFavorited ? '★' : '☆' }} {{ caseInfo.collectCount || 0 }}</text>
      </view>
    </view>

    <view class="comment-section">
      <view class="comment-title">评论 ({{ comments.length }})</view>

      <view class="comment-input-box">
        <input
          class="comment-input"
          v-model="commentText"
          placeholder="写下你的评论..."
          confirm-type="send"
          @confirm="submitComment"
        />
        <button class="comment-submit" size="mini" @click="submitComment">发送</button>
      </view>

      <view class="comment-list">
        <view class="comment-item" v-for="c in comments" :key="c._id">
          <view class="comment-user">{{ c.userName }}</view>
          <view class="comment-content">{{ c.content }}</view>
          <view class="comment-time">{{ formatTime(c.createTime) }}</view>
        </view>
        <view v-if="comments.length === 0" class="no-comment">
          <text>暂无评论，来说两句吧</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onLoad } from '@dcloudio/uni-app'
import {
  initCloud, getCaseById, getComments, addComment,
  toggleLike, toggleFavorite, checkLikeStatus, checkFavoriteStatus
} from '@/utils/cloud'

initCloud()

const caseId = ref('')
const caseInfo = ref(null)
const comments = ref([])
const commentText = ref('')
const isLiked = ref(false)
const isFavorited = ref(false)

const userId = ref('') // Will get from wx.cloud or login

onLoad((options) => {
  caseId.value = options.id
  loadCase()
  loadComments()
  loadInteractionStatus()
})

async function loadCase() {
  try {
    const res = await getCaseById(caseId.value)
    caseInfo.value = res.data
  } catch (e) {
    console.error('加载案例失败', e)
  }
}

async function loadComments() {
  try {
    const res = await getComments(caseId.value)
    comments.value = res.data
  } catch (e) {
    console.error('加载评论失败', e)
  }
}

async function loadInteractionStatus() {
  try {
    const [liked, favorited] = await Promise.all([
      checkLikeStatus(caseId.value, userId.value),
      checkFavoriteStatus(caseId.value, userId.value)
    ])
    isLiked.value = liked
    isFavorited.value = favorited
  } catch (e) {
    console.error('加载互动状态失败', e)
  }
}

async function handleLike() {
  try {
    const liked = await toggleLike(caseId.value, userId.value)
    isLiked.value = liked
    caseInfo.value.likeCount += liked ? 1 : -1
  } catch (e) {
    console.error('点赞失败', e)
  }
}

async function handleFavorite() {
  try {
    const favorited = await toggleFavorite(caseId.value, userId.value)
    isFavorited.value = favorited
    caseInfo.value.collectCount += favorited ? 1 : -1
  } catch (e) {
    console.error('收藏失败', e)
  }
}

async function submitComment() {
  if (!commentText.value.trim()) return
  try {
    await addComment({
      caseId: caseId.value,
      userId: userId.value,
      userName: '用户', // Simplified — real app gets from login
      content: commentText.value.trim()
    })
    commentText.value = ''
    await loadComments()
  } catch (e) {
    console.error('提交评论失败', e)
  }
}

function formatTime(date) {
  if (!date) return ''
  const d = new Date(date)
  const now = new Date()
  const diff = now - d
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  return `${d.getMonth() + 1}-${d.getDate()}`
}
</script>

<style scoped>
.page { background: #FFF; min-height: 100vh; padding-bottom: 40rpx; }
.swiper { width: 100%; height: 500rpx; }
.swiper-image { width: 100%; height: 100%; }
.no-image {
  width: 100%; height: 300rpx; background: #F0F0F0;
  display: flex; align-items: center; justify-content: center; color: #999;
}
.info-section { padding: 28rpx 24rpx; }
.case-name { font-size: 36rpx; font-weight: 700; margin-bottom: 16rpx; }
.case-tags { display: flex; gap: 10rpx; flex-wrap: wrap; margin-bottom: 16rpx; }
.tag { background: #E8F5E9; color: #2C7A4D; font-size: 22rpx; padding: 4rpx 14rpx; border-radius: 8rpx; }
.case-meta { font-size: 24rpx; color: #999; margin-bottom: 20rpx; }
.case-desc { font-size: 30rpx; line-height: 1.6; color: #333; }
.actions {
  display: flex; justify-content: center; gap: 60rpx;
  padding: 28rpx 0; border-top: 1rpx solid #F0F0F0; border-bottom: 1rpx solid #F0F0F0;
}
.action-btn { font-size: 30rpx; color: #999; padding: 12rpx 32rpx; }
.action-btn.active { color: #2C7A4D; }
.comment-section { padding: 28rpx 24rpx; }
.comment-title { font-size: 30rpx; font-weight: 600; margin-bottom: 20rpx; }
.comment-input-box { display: flex; gap: 12rpx; margin-bottom: 28rpx; align-items: center; }
.comment-input { flex: 1; height: 68rpx; background: #F5F5F5; border-radius: 34rpx; padding: 0 24rpx; font-size: 26rpx; }
.comment-submit { background: #2C7A4D; color: #FFF; border: none; font-size: 24rpx; }
.comment-item { padding: 20rpx 0; border-bottom: 1rpx solid #F5F5F5; }
.comment-user { font-size: 26rpx; font-weight: 500; margin-bottom: 8rpx; }
.comment-content { font-size: 28rpx; color: #333; margin-bottom: 8rpx; }
.comment-time { font-size: 22rpx; color: #CCC; }
.no-comment { text-align: center; padding: 60rpx 0; color: #999; }
</style>
```

- [ ] **Step 2: Verify compilation**

```bash
npm run dev:mp-weixin
```

Expected: project compiles. Detail page renders when navigated to with an ID.

- [ ] **Step 3: Commit**

```bash
git add pages/detail/
git commit -m "feat: add case detail page with like, collect, and comment"
```

---

### Task 6: Build the upload case page

**Goal:** Build the form page for uploading new cases with image selection and cloud storage upload.

**Files:**
- Create: `pages/upload/upload.vue`

**Acceptance Criteria:**
- [ ] Form fields: name input, description textarea, tag selector
- [ ] Image picker opens phone gallery, supports up to 9 images
- [ ] Images upload to cloud storage; returned file IDs stored
- [ ] Submit saves case to cloud DB and navigates back + shows success toast
- [ ] Form validates required fields (name is required)

**Verify:** Open upload page, fill form, select images, submit. Verify case appears in cloud DB and on discovery page.

**Steps:**

- [ ] **Step 1: Create pages/upload/upload.vue**

```vue
<template>
  <view class="page">
    <view class="form-section">
      <view class="form-label">案例名称 <text class="required">*</text></view>
      <input class="form-input" v-model="name" placeholder="请输入案例名称" />

      <view class="form-label">分类标签</view>
      <tag-selector @change="onTagsChange" />

      <view class="form-label">简要描述</view>
      <textarea
        class="form-textarea"
        v-model="description"
        placeholder="介绍这个案例的基本情况..."
        :maxlength="500"
      />

      <view class="form-label">案例图片</view>
      <view class="image-grid">
        <view
          class="image-item"
          v-for="(img, idx) in tempImages"
          :key="idx"
          @click="previewImage(idx)"
        >
          <image :src="img" mode="aspectFill" class="uploaded-image" />
          <view class="remove-btn" @click.stop="removeImage(idx)">×</view>
        </view>
        <view
          class="add-image"
          v-if="tempImages.length < 9"
          @click="chooseImage"
        >
          <text class="add-icon">+</text>
          <text class="add-text">添加图片</text>
        </view>
      </view>
    </view>

    <view class="submit-bar">
      <button class="submit-btn" @click="handleSubmit" :disabled="submitting">
        {{ submitting ? '提交中...' : '发布案例' }}
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { initCloud, addCase } from '@/utils/cloud'
import TagSelector from '@/components/tag-selector/tag-selector.vue'

initCloud()

const name = ref('')
const description = ref('')
const selectedTags = ref([])
const tempImages = ref([])
const submitting = ref(false)
const userId = ref('')

function onTagsChange(tags) {
  selectedTags.value = tags
}

function chooseImage() {
  const remain = 9 - tempImages.value.length
  uni.chooseImage({
    count: remain,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success(res) {
      tempImages.value.push(...res.tempFilePaths)
    }
  })
}

function removeImage(idx) {
  tempImages.value.splice(idx, 1)
}

function previewImage(idx) {
  uni.previewImage({
    urls: tempImages.value,
    current: idx
  })
}

async function handleSubmit() {
  if (!name.value.trim()) {
    uni.showToast({ title: '请填写案例名称', icon: 'none' })
    return
  }

  submitting.value = true
  try {
    const cloudImageIds = []
    for (const path of tempImages.value) {
      const res = await wx.cloud.uploadFile({
        cloudPath: `cases/${Date.now()}_${Math.random().toString(36).slice(2)}.jpg`,
        filePath: path
      })
      cloudImageIds.push(res.fileID)
    }

    await addCase({
      name: name.value.trim(),
      tags: selectedTags.value,
      description: description.value.trim(),
      images: cloudImageIds,
      authorId: userId.value,
      authorName: '用户'
    })

    uni.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/index/index' })
    }, 1500)
  } catch (e) {
    console.error('发布失败', e)
    uni.showToast({ title: '发布失败，请重试', icon: 'error' })
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #F5F5F5;
  padding-bottom: 120rpx;
}
.form-section {
  background: #FFF;
  margin: 20rpx 0;
  padding: 28rpx 24rpx;
}
.form-label {
  font-size: 28rpx;
  font-weight: 500;
  margin-bottom: 12rpx;
  margin-top: 24rpx;
}
.form-label:first-child { margin-top: 0; }
.required { color: #F44336; }
.form-input {
  height: 80rpx;
  background: #F5F5F5;
  border-radius: 12rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
}
.form-textarea {
  width: 100%;
  height: 180rpx;
  background: #F5F5F5;
  border-radius: 12rpx;
  padding: 16rpx 20rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}
.image-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}
.image-item {
  position: relative;
  width: 200rpx;
  height: 200rpx;
}
.uploaded-image {
  width: 100%;
  height: 100%;
  border-radius: 12rpx;
}
.remove-btn {
  position: absolute;
  top: -10rpx;
  right: -10rpx;
  width: 44rpx;
  height: 44rpx;
  background: #F44336;
  color: #FFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
}
.add-image {
  width: 200rpx;
  height: 200rpx;
  background: #F5F5F5;
  border-radius: 12rpx;
  border: 2rpx dashed #CCC;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.add-icon {
  font-size: 56rpx;
  color: #CCC;
}
.add-text {
  font-size: 22rpx;
  color: #999;
  margin-top: 8rpx;
}
.submit-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx 24rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  background: #FFF;
  box-shadow: 0 -2rpx 12rpx rgba(0,0,0,0.06);
}
.submit-btn {
  width: 100%;
  height: 88rpx;
  background: #2C7A4D;
  color: #FFF;
  border-radius: 44rpx;
  border: none;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.submit-btn[disabled] {
  opacity: 0.6;
}
</style>
```

- [ ] **Step 2: Verify compilation**

```bash
npm run dev:mp-weixin
```

Expected: project compiles. Upload page renders with all form fields.

- [ ] **Step 3: Commit**

```bash
git add pages/upload/
git commit -m "feat: add case upload page with image handling"
```

---

### Task 7: Build the profile page

**Goal:** Build the personal center tab page showing user stats, upload history, and favorites.

**Files:**
- Create: `pages/profile/profile.vue`

**Acceptance Criteria:**
- [ ] Shows upload count and favorite count at top
- [ ] "我的上传" section lists user's cases with tap to detail
- [ ] "我的收藏" section lists favorited cases
- [ ] Switches between uploads/favorites via segmented control

**Verify:** Open profile tab. Stats and lists render correctly. Tap on a case navigates to detail.

**Steps:**

- [ ] **Step 1: Create pages/profile/profile.vue**

```vue
<template>
  <view class="page">
    <view class="stats-row">
      <view class="stat-card">
        <text class="stat-num">{{ uploadCount }}</text>
        <text class="stat-label">我上传的</text>
      </view>
      <view class="stat-card">
        <text class="stat-num">{{ favoriteCount }}</text>
        <text class="stat-label">我收藏的</text>
      </view>
    </view>

    <view class="tab-row">
      <view
        class="tab-item"
        :class="{ active: activeTab === 'uploads' }"
        @click="activeTab = 'uploads'"
      >我的上传</view>
      <view
        class="tab-item"
        :class="{ active: activeTab === 'favorites' }"
        @click="activeTab = 'favorites'"
      >我的收藏</view>
    </view>

    <scroll-view class="list" scroll-y>
      <case-card
        v-for="item in displayList"
        :key="item._id || item.caseId"
        :item="activeTab === 'favorites' ? item.caseData || item : item"
        @click="goDetail"
      />
      <view v-if="displayList.length === 0" class="empty">
        <text>{{ activeTab === 'uploads' ? '暂无上传' : '暂无收藏' }}</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { initCloud, getMyUploads, getMyFavorites, getCaseById } from '@/utils/cloud'
import CaseCard from '@/components/case-card/case-card.vue'

initCloud()

const activeTab = ref('uploads')
const uploads = ref([])
const favorites = ref([])
const userId = ref('')

onMounted(() => {
  loadData()
})

async function loadData() {
  try {
    const [uploadRes, favRes] = await Promise.all([
      getMyUploads(userId.value),
      getMyFavorites(userId.value)
    ])
    uploads.value = uploadRes.data

    // For each favorite, load the associated case data
    const favList = []
    for (const fav of favRes.data) {
      try {
        const caseRes = await getCaseById(fav.caseId)
        if (caseRes.data) {
          favList.push({ ...fav, caseData: caseRes.data })
        }
      } catch (e) {
        console.error('加载收藏案例失败', fav.caseId, e)
      }
    }
    favorites.value = favList
  } catch (e) {
    console.error('加载数据失败', e)
  }
}

const uploadCount = computed(() => uploads.value.length)
const favoriteCount = computed(() => favorites.value.length)
const displayList = computed(() =>
  activeTab.value === 'uploads' ? uploads.value : favorites.value
)

function goDetail(item) {
  const id = item._id || item.caseId
  uni.navigateTo({ url: `/pages/detail/detail?id=${id}` })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #F5F5F5;
}
.stats-row {
  display: flex;
  padding: 40rpx 24rpx;
  gap: 24rpx;
  background: #FFF;
  margin-bottom: 20rpx;
}
.stat-card {
  flex: 1;
  text-align: center;
  padding: 28rpx 0;
  background: #F9F9F9;
  border-radius: 16rpx;
}
.stat-num {
  display: block;
  font-size: 48rpx;
  font-weight: 700;
  color: #2C7A4D;
}
.stat-label {
  display: block;
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}
.tab-row {
  display: flex;
  background: #FFF;
  margin-bottom: 20rpx;
}
.tab-item {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #666;
  border-bottom: 4rpx solid transparent;
}
.tab-item.active {
  color: #2C7A4D;
  border-bottom-color: #2C7A4D;
  font-weight: 500;
}
.list {
  padding-top: 20rpx;
}
.empty {
  text-align: center;
  padding: 80rpx 0;
  color: #999;
  font-size: 28rpx;
}
</style>
```

- [ ] **Step 2: Verify compilation**

```bash
npm run dev:mp-weixin
```

Expected: project compiles. Profile page renders with stats and tabbed lists.

- [ ] **Step 3: Commit**

```bash
git add pages/profile/
git commit -m "feat: add profile page with uploads and favorites"
```

---

### Task 8: Integration and final verification

**Goal:** Ensure all pages connect correctly, navigation flows work end-to-end, and the app is ready for testing in WeChat DevTools.

**Files:**
- Modify: `pages.json` — confirm all routes are correct
- Create: `cloudfunctions/` placeholder directory

**Acceptance Criteria:**
- [ ] All 4 pages compile without errors
- [ ] Tab bar switches between index and profile correctly
- [ ] Index → detail navigation works via case card tap
- [ ] Upload page → redirects to index after successful submission
- [ ] Profile → detail navigation works for both uploads and favorites
- [ ] All cloud DB operations are wired with correct collection names matching the schema
- [ ] No console errors on app launch

**Verify:** Load project in WeChat DevTools and walk through the complete user flow: browse cases → view detail → like/collect/comment → upload new case → check profile.

**Steps:**

- [ ] **Step 1: Verify all routes are registered**

Confirm `pages.json` includes all four pages and the tab bar links are correct. The file created in Task 1 should already have this — double-check.

- [ ] **Step 2: Create cloudfunctions directory placeholder**

```bash
mkdir -p cloudfunctions
echo "# Cloud Functions" > cloudfunctions/README.md
```

- [ ] **Step 3: Add .gitignore**

```gitignore
node_modules/
dist/
.DS_Store
*.log
```

- [ ] **Step 4: Full compilation check**

```bash
npm run dev:mp-weixin
```

Expected: no compilation errors. Output in `dist/dev/mp-weixin/`.

- [ ] **Step 5: Manual verification checklist**

In WeChat DevTools:
- [ ] Tab 1 (案例广场) shows case list
- [ ] Tag selector and search filter cases
- [ ] Tap case card → opens detail page
- [ ] Detail page shows images, info, like/collect/comment
- [ ] Tab "上传案例" (via navigator or button) shows upload form
- [ ] Tab 2 (个人中心) shows stats and lists
- [ ] Upload and favorites in profile navigate to detail

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: complete integration — all 4 pages connected"
```
