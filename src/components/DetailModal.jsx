import { useState, useEffect, useRef, useCallback } from 'react'
import SpecularButton from './SpecularButton.jsx'

export default function DetailModal({
  item, index, total,
  onClose, onNavigate,
  allData, filteredData,
  onCardClick,
  userLikes, userFavs, userComments,
  onToggleLike, onToggleFav, onSendComment
}) {
  const [commentText, setCommentText] = useState('')
  const [isZoomed, setIsZoomed] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const dragStart = useRef({ x: 0, y: 0 })

  const liked = !!userLikes[item.id]
  const faved = !!userFavs[item.id]
  const totalLikes = (item.likes || 0) + (liked ? 1 : 0)
  const comments = userComments[item.id] || []

  // 重置状态
  useEffect(() => {
    setIsZoomed(false)
    setIsDragging(false)
    setPan({ x: 0, y: 0 })
    setCommentText('')
  }, [item.id])

  // 键盘快捷键
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && index > 0) onNavigate(-1)
      if (e.key === 'ArrowRight' && index < total - 1) onNavigate(1)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [index, total, onClose, onNavigate])

  const toggleZoom = () => {
    setIsZoomed(prev => {
      if (prev) {
        setPan({ x: 0, y: 0 })
      }
      return !prev
    })
  }

  const handleMouseDown = (e) => {
    if (!isZoomed) return
    setIsDragging(true)
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !isZoomed) return
    const newX = Math.max(-200, Math.min(200, e.clientX - dragStart.current.x))
    const newY = Math.max(-200, Math.min(200, e.clientY - dragStart.current.y))
    setPan({ x: newX, y: newY })
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleSendComment = () => {
    const text = commentText.trim()
    if (!text) return
    onSendComment(item.id, text)
    setCommentText('')
  }

  // 相似推荐
  const similarItems = (() => {
    const currentTags = new Set(item.tags || [])
    const similar = allData
      .filter(d => d.id !== item.id)
      .map(d => {
        const sharedTags = (d.tags || []).filter(t => currentTags.has(t)).length
        return { item: d, score: sharedTags }
      })
      .filter(d => d.score > 0)
      .sort((a, b) => b.score - a.score)

    if (similar.length === 0) {
      return allData
        .filter(d => d.id !== item.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 6)
    }
    return similar.slice(0, 6).map(s => s.item)
  })()

  const dimLabels = ['建筑类型', '设计风格', '材料元素', '色彩特征', '场景用途']
  const isAiTagged = item.aiTagged && item.aiTags

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        {/* 图片区 */}
        <div className="modal-image-section">
          {index > 0 && (
            <div className="modal-nav prev" onClick={(e) => { e.stopPropagation(); onNavigate(-1) }} title="上一张">
              <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
            </div>
          )}

          <div
            className={`modal-image-container ${isZoomed ? 'zoomed' : ''} ${isDragging ? 'dragging' : ''}`}
            onClick={(e) => { if (!isDragging) { e.stopPropagation(); toggleZoom() } }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <img
              className="modal-image"
              src={item.imagePath}
              alt={item.title}
              decoding="async"
              fetchpriority="high"
              style={isZoomed ? { transform: `scale(2) translate(${pan.x / 2}px, ${pan.y / 2}px)` } : {}}
            />
            {!isZoomed && (
              <div className="zoom-hint">
                <svg viewBox="0 0 24 24"><path d="M15 3l2.3 2.3-2.89 2.87 1.42 1.42L18.7 6.7 21 9V3zM3 9l2.3-2.3 2.87 2.89 1.42-1.42L6.7 5.3 9 3H3zm6 12l-2.3-2.3 2.89-2.87-1.42-1.42L5.3 17.3 3 15v6zm12-6l-2.3 2.3-2.87-2.89-1.42 1.42 2.89 2.87L15 21v6z"/></svg>
                <span>点击图片放大查看</span>
              </div>
            )}
          </div>

          {index < total - 1 && (
            <div className="modal-nav next" onClick={(e) => { e.stopPropagation(); onNavigate(1) }} title="下一张">
              <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
            </div>
          )}
        </div>

        {/* 信息区 */}
        <div className="modal-info-section">
          <div className="modal-info-header">
            <div className="modal-close" onClick={onClose}>
              <svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </div>
            <h2 className="modal-title">{item.title}</h2>
            <div className="modal-author">
              <span className="name">{item.username || '未知作者'}</span>
              <span className="dot">·</span>
              <span className="date">{item.dateFormatted || ''}</span>
              <span className="dot">·</span>
              <span>{totalLikes} 点赞</span>
            </div>
          </div>

          <div className="modal-info-body">
            {/* AI 五维标签 */}
            <div className="ai-section">
              <div className="ai-section-title">
                <span className="ai-badge">AI</span>
                <span>智能打标</span>
                <span className={`ai-tag-status ${isAiTagged ? 'tagged' : 'untagged'}`}>
                  {isAiTagged ? '已打标' : '尚未AI打标'}
                </span>
              </div>
              {isAiTagged ? (
                <div className="ai-tag-dimensions">
                  {dimLabels.map(label => {
                    const val = item.aiTags[label] || ''
                    const parts = val.split(/[,，、]/).filter(s => s.trim())
                    if (parts.length === 0) return null
                    return (
                      <div key={label} className="ai-tag-dim-row">
                        <span className="ai-tag-dim-label">{label}</span>
                        <div className="ai-tag-dim-values">
                          {parts.map((p, i) => (
                            <span key={i} className="ai-tag-dim-value">{p.trim()}</span>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="tag-list">
                  {(item.tags || ['建筑设计']).map((tag, i) => (
                    <span key={i} className="tag-item">{tag}</span>
                  ))}
                </div>
              )}
            </div>

            {/* AI 解析 */}
            <div className="ai-section">
              <div className="ai-section-title">
                <span className="ai-badge">AI</span>
                <span>智能解析</span>
              </div>
              <div className="ai-analysis-box">
                <div className="ai-analysis-text">
                  {item.aiAnalysis || item.analysis || '暂无AI解析'}
                </div>
              </div>
            </div>

            {/* 相似推荐 */}
            <div className="ai-section">
              <div className="ai-section-title">
                <span className="ai-badge">AI</span>
                <span>相似推荐</span>
              </div>
              <div className="similar-grid">
                {similarItems.length === 0 ? (
                  <div className="similar-empty">暂无相似推荐</div>
                ) : similarItems.slice(0, 6).map(s => (
                  <div
                    key={s.id}
                    className="similar-card"
                    onClick={() => {
                      const idx = filteredData.findIndex(d => d.id === s.id)
                      if (idx >= 0) {
                        onCardClick(s, idx)
                      } else {
                        // 不在当前列表中，直接设置
                        onCardClick(s, -1)
                      }
                    }}
                  >
                    <img src={s.imagePath} alt={s.title} loading="lazy" decoding="async" />
                    <div className="similar-name">{s.title}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 原帖链接 */}
            {item.pageLink && (
              <a
                className="source-link"
                href={item.pageLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>
                <span>查看原帖链接</span>
              </a>
            )}

            {/* 评论列表 */}
            {comments.length > 0 && (
              <div className={`comment-list ${comments.length > 0 ? 'expanded' : ''}`}>
                {comments.map((c, i) => (
                  <div key={i} className="comment-item">
                    <div className="comment-avatar">{c.author.charAt(0)}</div>
                    <div className="comment-body">
                      <div className="comment-author">{c.author}</div>
                      <div className="comment-text">{c.text}</div>
                      <div className="comment-time">{c.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 互动栏 */}
          <div className="modal-actions">
            <button
              className={`action-btn ${liked ? 'liked' : ''}`}
              onClick={() => onToggleLike(item.id)}
            >
              <svg viewBox="0 0 24 24" style={{ fill: 'var(--like-color)' }}><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              <span className="count">{totalLikes}</span>
            </button>
            <button
              className={`action-btn ${faved ? 'faved' : ''}`}
              onClick={() => onToggleFav(item.id)}
            >
              <svg viewBox="0 0 24 24" style={{ fill: 'var(--fav-color)' }}><path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
              <span className="count">{faved ? 1 : 0}</span>
            </button>
            <div className="comment-input-area">
              <input
                type="text"
                className="comment-input"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSendComment() }}
                placeholder="写下你的评论..."
              />
              <SpecularButton
                size="sm"
                radius={18}
                tint="#B0894F"
                tintOpacity={0.08}
                textColor="#D4A03C"
                lineColor="#D4A03C"
                baseColor="#8B6B3A"
                intensity={1}
                shineSize={10}
                shineFade={40}
                thickness={1.1}
                proximity={200}
                className="specular-button--send"
                onClick={handleSendComment}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                发送
              </SpecularButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
