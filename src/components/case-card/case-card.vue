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
