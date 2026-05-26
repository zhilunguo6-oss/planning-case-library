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
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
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
const userId = ref('')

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
      userName: '用户',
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
