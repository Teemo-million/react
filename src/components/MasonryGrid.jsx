import { useState } from 'react'

export default function MasonryGrid({ items, userLikes, onCardClick }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        <h3>未找到匹配的图片</h3>
        <p>试试其他关键词或标签</p>
      </div>
    )
  }

  return (
    <section className="gallery-section">
      <div className="section-header">
        <h2 className="section-title">灵感画廊</h2>
        <span className="section-count">{items.length} 张图片</span>
      </div>
      <div className="masonry">
        {items.map((item, idx) => (
          <ImageCard
            key={item.id}
            item={item}
            index={idx}
            liked={!!userLikes[item.id]}
            onClick={() => onCardClick(item, idx)}
          />
        ))}
      </div>
    </section>
  )
}

function ImageCard({ item, index, liked, onClick }) {
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const totalLikes = (item.likes || 0) + (liked ? 1 : 0)
  // 前4张视为首屏可见，高优先级加载；其余懒加载
  const isAboveFold = index < 4

  const handleLinkClick = (e, link) => {
    e.stopPropagation()
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div
      className="masonry-item"
      style={{ animationDelay: `${Math.min(index * 0.04, 0.4)}s` }}
    >
      <div className="card" onClick={onClick}>
        {/* hover 右上角链接按钮 */}
        {item.pageLink && (
          <div
            className="card-link-btn"
            onClick={(e) => handleLinkClick(e, item.pageLink)}
            title="查看原帖"
          >
            <svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>
          </div>
        )}

        {/* 点赞徽章 */}
        <div className="card-like-badge">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          {totalLikes}
        </div>

        {/* 图片 */}
        <div className="card-img-wrapper">
          {!imgLoaded && !imgError && <div className="img-skeleton" />}
          {imgError ? (
            <div className="img-error-placeholder" />
          ) : (
            <img
              src={item.imagePath}
              alt={item.title}
              loading={isAboveFold ? 'eager' : 'lazy'}
              decoding="async"
              fetchpriority={isAboveFold ? 'high' : 'low'}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              style={{ opacity: imgLoaded ? 1 : 0 }}
            />
          )}
        </div>

        {/* hover 底部标题浮动 */}
        <div className="card-overlay">
          <div className="card-title">{item.title}</div>
          <div className="card-meta">
            <span className="author">{item.username || '未知作者'}</span>
            {item.dateFormatted && <span>· {item.dateFormatted}</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
