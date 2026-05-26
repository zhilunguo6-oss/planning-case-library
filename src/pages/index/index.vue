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
