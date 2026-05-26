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
        :item="activeTab === 'favorites' ? (item.caseData || item) : item"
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
