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
