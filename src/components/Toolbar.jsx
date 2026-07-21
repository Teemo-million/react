export default function Toolbar({
  searchTerm, setSearchTerm,
  activeTag, setActiveTag,
  sortMode, setSortMode,
  tags
}) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <svg className="icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="搜索标题、作者、标签..."
        />
      </div>

      <div className="tag-filters">
        {tags.map(tag => (
          <div
            key={tag}
            className={`tag-pill ${activeTag === tag ? 'active' : ''}`}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </div>
        ))}
      </div>

      <select
        className="sort-select"
        value={sortMode}
        onChange={(e) => setSortMode(e.target.value)}
      >
        <option value="date-desc">最新优先</option>
        <option value="date-asc">最早优先</option>
        <option value="likes-desc">最多点赞</option>
        <option value="likes-asc">最少点赞</option>
        <option value="title">标题排序</option>
      </select>
    </div>
  )
}
