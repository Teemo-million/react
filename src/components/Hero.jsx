import CursorGrid from './CursorGrid.jsx'

export default function Hero({ onEnterGallery, totalCount, likedCount, favCount }) {
  return (
    <section className="hero">
      {/* Cursor Grid 鼠标交互动效层 */}
      <div className="cursor-grid-layer">
        <CursorGrid
          cellSize={64}
          color="#C4A052"
          radius={150}
          falloff="smooth"
          holdTime={400}
          fadeDuration={800}
          lineWidth={1.4}
          maxOpacity={0.85}
          fillOpacity={0.04}
          gridOpacity={0}
          cellRadius={3}
          clickPulse={true}
          pulseSpeed={600}
        />
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="dot"></span>
          <span>AI POWERED · 建筑设计灵感平台</span>
        </div>

        <h1 className="hero-title">
          建筑灵感 <span className="accent">一点就通</span>
        </h1>

        <p className="hero-subtitle">
          汇集全球优秀建筑设计案例，AI 智能打标精准检索<br />
          让每一次灵感探索都高效而愉悦
        </p>

        <div className="hero-actions">
          <button className="btn btn-primary" onClick={onEnterGallery}>
            <svg viewBox="0 0 24 24"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/></svg>
            开始探索灵感
          </button>
          <button className="btn btn-ghost" onClick={() => {
            onEnterGallery()
            setTimeout(() => {
              const el = document.querySelector('.gallery-section')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }, 100)
          }}>
            浏览全部
          </button>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="num">{totalCount}</div>
            <div className="label">灵感图片</div>
          </div>
          <div className="hero-stat">
            <div className="num">{likedCount}</div>
            <div className="label">已点赞</div>
          </div>
          <div className="hero-stat">
            <div className="num">{favCount}</div>
            <div className="label">已收藏</div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" onClick={onEnterGallery}>
        <span>向下滚动探索</span>
        <span className="arrow"></span>
      </div>
    </section>
  )
}
