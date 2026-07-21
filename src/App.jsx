import { useState, useEffect, useCallback, useMemo } from 'react'
import { inspirationData } from './data/inspirationData.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Toolbar from './components/Toolbar.jsx'
import MasonryGrid from './components/MasonryGrid.jsx'
import DetailModal from './components/DetailModal.jsx'
import PersonalSpace from './components/PersonalSpace.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  // 页面状态
  const [page, setPage] = useState('hero')

  // 互动数据（全局共享，持久化到 localStorage）
  const [userLikes, setUserLikes] = useLocalStorage('insp_likes', {})
  const [userFavs, setUserFavs] = useLocalStorage('insp_favs', {})
  const [userComments, setUserComments] = useLocalStorage('insp_comments', {})

  // 搜索 / 标签 / 排序
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTag, setActiveTag] = useState('全部')
  const [sortMode, setSortMode] = useState('date-desc')

  // 详情弹窗
  const [modalItem, setModalItem] = useState(null)
  const [modalIndex, setModalIndex] = useState(0)
  const [modalList, setModalList] = useState([])

  // 顶部导航 scrolled 状态
  const [scrolled, setScrolled] = useState(false)

  // 监听滚动
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 切换页面时滚动到顶部
  const switchPage = useCallback((target) => {
    setPage(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // 收集所有标签
  const allTags = useMemo(() => {
    const tagSet = new Set()
    inspirationData.forEach(item => {
      if (item.tags) item.tags.forEach(t => tagSet.add(t))
      if (item.aiTags) {
        Object.values(item.aiTags).forEach(val => {
          if (val) val.split(/[,，、]/).forEach(v => {
            const trimmed = v.trim()
            if (trimmed) tagSet.add(trimmed)
          })
        })
      }
    })
    return ['全部', ...Array.from(tagSet).sort()]
  }, [])

  // 过滤 + 排序
  const filteredData = useMemo(() => {
    let result = inspirationData.filter(item => {
      // 标签过滤
      if (activeTag !== '全部') {
        const itemTags = new Set(item.tags || [])
        if (item.aiTags) {
          Object.values(item.aiTags).forEach(val => {
            if (val) val.split(/[,，、]/).forEach(v => {
              const trimmed = v.trim()
              if (trimmed) itemTags.add(trimmed)
            })
          })
        }
        if (!itemTags.has(activeTag)) return false
      }
      // 搜索过滤
      if (searchTerm) {
        const text = (item.title + ' ' + item.username + ' ' + (item.tags || []).join(' ')).toLowerCase()
        if (!text.includes(searchTerm.toLowerCase())) return false
      }
      return true
    })

    // 排序
    switch (sortMode) {
      case 'date-desc': result.sort((a, b) => b.date.localeCompare(a.date)); break
      case 'date-asc': result.sort((a, b) => a.date.localeCompare(b.date)); break
      case 'likes-desc': result.sort((a, b) => b.likes - a.likes); break
      case 'likes-asc': result.sort((a, b) => a.likes - b.likes); break
      case 'title': result.sort((a, b) => a.title.localeCompare(b.title, 'zh')); break
    }

    return result
  }, [activeTag, searchTerm, sortMode])

  // 打开详情弹窗
  const openModal = useCallback((item, index, list) => {
    const useList = list || filteredData
    const realIndex = index >= 0 ? index : useList.findIndex(d => d.id === item.id)
    setModalItem(item)
    setModalIndex(realIndex >= 0 ? realIndex : 0)
    setModalList(useList)
    document.body.style.overflow = 'hidden'
  }, [filteredData])

  // 关闭详情弹窗
  const closeModal = useCallback(() => {
    setModalItem(null)
    document.body.style.overflow = ''
  }, [])

  // 上一张 / 下一张
  const navModal = useCallback((direction) => {
    const newIndex = modalIndex + direction
    if (newIndex >= 0 && newIndex < modalList.length) {
      setModalIndex(newIndex)
      setModalItem(modalList[newIndex])
    }
  }, [modalIndex, modalList])

  // 点赞切换
  const toggleLike = useCallback((itemId) => {
    setUserLikes(prev => {
      const next = { ...prev }
      if (next[itemId]) delete next[itemId]
      else next[itemId] = true
      return next
    })
  }, [setUserLikes])

  // 收藏切换
  const toggleFav = useCallback((itemId) => {
    setUserFavs(prev => {
      const next = { ...prev }
      if (next[itemId]) delete next[itemId]
      else next[itemId] = true
      return next
    })
  }, [setUserFavs])

  // 发送评论
  const sendComment = useCallback((itemId, text) => {
    setUserComments(prev => {
      const next = { ...prev }
      if (!next[itemId]) next[itemId] = []
      next[itemId] = [...next[itemId], {
        author: '设计师',
        text,
        time: new Date().toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      }]
      return next
    })
  }, [setUserComments])

  // 获取点赞图片列表
  const likedItems = useMemo(() => inspirationData.filter(item => userLikes[item.id]), [userLikes])
  // 获取收藏图片列表
  const favItems = useMemo(() => inspirationData.filter(item => userFavs[item.id]), [userFavs])
  // 获取评论历史
  const commentHistory = useMemo(() => {
    const history = []
    Object.entries(userComments).forEach(([itemId, comments]) => {
      const item = inspirationData.find(d => d.id === parseInt(itemId))
      if (item) {
        comments.forEach(c => {
          history.push({ ...c, item })
        })
      }
    })
    return history.sort((a, b) => b.time.localeCompare(a.time))
  }, [userComments])

  return (
    <>
      <Header
        page={page}
        onNavigate={switchPage}
        scrolled={scrolled}
        totalCount={inspirationData.length}
      />

      {page === 'hero' && (
        <Hero
          onEnterGallery={() => switchPage('gallery')}
          totalCount={inspirationData.length}
          likedCount={Object.keys(userLikes).length}
          favCount={Object.keys(userFavs).length}
        />
      )}

      {page === 'gallery' && (
        <>
          <Toolbar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            activeTag={activeTag}
            setActiveTag={setActiveTag}
            sortMode={sortMode}
            setSortMode={setSortMode}
            tags={allTags}
          />
          <MasonryGrid
            items={filteredData}
            userLikes={userLikes}
            onCardClick={openModal}
          />
        </>
      )}

      {page === 'personal' && (
        <PersonalSpace
          likedItems={likedItems}
          favItems={favItems}
          commentHistory={commentHistory}
          userLikes={userLikes}
          onCardClick={openModal}
        />
      )}

      {modalItem && (
        <DetailModal
          item={modalItem}
          index={modalIndex}
          total={modalList.length}
          onClose={closeModal}
          onNavigate={navModal}
          allData={inspirationData}
          filteredData={modalList}
          onCardClick={openModal}
          userLikes={userLikes}
          userFavs={userFavs}
          userComments={userComments}
          onToggleLike={toggleLike}
          onToggleFav={toggleFav}
          onSendComment={sendComment}
        />
      )}

      <BackToTop />
    </>
  )
}
