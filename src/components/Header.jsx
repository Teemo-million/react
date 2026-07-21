export default function Header({ page, onNavigate, scrolled, totalCount }) {
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        {/* 左侧 Logo */}
        <div className="header-left" onClick={() => onNavigate('hero')}>
          <div className="logo">
            <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <div>
            <div className="brand-title">设计师灵感库</div>
            <div className="brand-sub">ARCHITECTURE INSPIRATION</div>
          </div>
        </div>

        {/* 中间导航 */}
        <nav className="nav-menu">
          <div
            className={`nav-item ${page === 'hero' ? 'active' : ''}`}
            onClick={() => onNavigate('hero')}
          >
            首页
          </div>
          <div
            className={`nav-item ${page === 'gallery' ? 'active' : ''}`}
            onClick={() => onNavigate('gallery')}
          >
            灵感库
          </div>
          <div
            className={`nav-item ${page === 'personal' ? 'active' : ''}`}
            onClick={() => onNavigate('personal')}
          >
            个人空间
          </div>
        </nav>

        {/* 右侧用户区 */}
        <div className="header-right">
          <div className="user-avatar" onClick={() => onNavigate('personal')}>
            <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
          <span className="user-name">设计师</span>
        </div>
      </div>
    </header>
  )
}
