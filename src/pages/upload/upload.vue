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
