import { useState } from 'react'

export default function PersonalSpace({
  likedItems, favItems, commentHistory,
  userLikes, onCardClick
}) {
  const [activeTab, setActiveTab] = useState('likes') // 'likes' | 'favs' | 'comments'

  const tabs = [
    { key: 'likes', label: '我的点赞', count: likedItems.length },
    { key: 'favs', label: '我的收藏', count: favItems.length },
    { key: 'comments', label: '评论历史', count: commentHistory.length }
  ]

  const currentItems = activeTab === 'likes' ? likedItems : favItems

  return (
    <div className="personal-space">
      <div className="personal-header">
        <h1 className="personal-title">个人空间</h1>
        <p className="personal-sub">管理你的点赞、收藏与评论记录</p>
      </div>

      <div className="personal-tabs">
        {tabs.map(tab => (
          <div
            key={tab.key}
            className={`personal-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            <span className="badge">{tab.count}</span>
          </div>
        ))}
      </div>

      {/* 点赞 / 收藏 - 瀑布流展示 */}
      {(activeTab === 'likes' || activeTab === 'favs') && (
        <>
          {currentItems.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              <h3>{activeTab === 'likes' ? '还没有点赞过图片' : '还没有收藏过图片'}</h3>
              <p>去灵感库发现更多精彩设计吧</p>
            </div>
          ) : (
            <div className="masonry">
              {currentItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="masonry-item"
                  style={{ animationDelay: `${Math.min(idx * 0.05, 0.6)}s` }}
                >
                  <div className="card" onClick={() => onCardClick(item, idx, currentItems)}>
                    {item.pageLink && (
                      <div
                        className="card-link-btn"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(item.pageLink, '_blank', 'noopener,noreferrer')
                        }}
                        title="查看原帖"
                      >
                        <svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>
                      </div>
                    )}
                    <div className="card-like-badge">
                      <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                      {(item.likes || 0) + (userLikes[item.id] ? 1 : 0)}
                    </div>
                    <div className="card-img-wrapper">
                      <img src={item.imagePath} alt={item.title} loading="lazy" decoding="async" />
                    </div>
                    <div className="card-overlay">
                      <div className="card-title">{item.title}</div>
                      <div className="card-meta">
                        <span className="author">{item.username || '未知作者'}</span>
                        {item.dateFormatted && <span>· {item.dateFormatted}</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* 评论历史 */}
      {activeTab === 'comments' && (
        <>
          {commentHistory.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z"/></svg>
              <h3>还没有评论记录</h3>
              <p>在详情页发表你的第一条评论吧</p>
            </div>
          ) : (
            <div className="comment-history-list">
              {commentHistory.map((c, i) => (
                <div
                  key={i}
                  className="comment-history-item"
                  onClick={() => onCardClick(c.item, -1, [c.item])}
                >
                  <img
                    className="comment-history-thumb"
                    src={c.item.imagePath}
                    alt={c.item.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="comment-history-content">
                    <div className="comment-history-title">{c.item.title}</div>
                    <div className="comment-history-text">{c.text}</div>
                    <div className="comment-history-time">{c.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
