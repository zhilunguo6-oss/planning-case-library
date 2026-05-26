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
