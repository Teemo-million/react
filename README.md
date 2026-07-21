# 建筑灵感库 · Architecture Inspiration

面向建筑设计人群的 AI 灵感素材库，瀑布流展示建筑设计图片，支持 AI 五维打标、详情查看、点赞收藏评论。

## 技术栈

- **React 18** + **Vite 5**
- 纯前端，本地运行，无需后端
- 数据持久化基于 localStorage

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
react/
├── public/
│   └── image/              # 建筑设计图片素材
├── src/
│   ├── components/
│   │   ├── Header.jsx       # 顶部导航栏
│   │   ├── Hero.jsx         # 全屏首页 HERO
│   │   ├── Toolbar.jsx      # 搜索/标签/排序工具栏
│   │   ├── MasonryGrid.jsx  # 瀑布流图片展示
│   │   ├── DetailModal.jsx  # 图片详情弹窗
│   │   ├── PersonalSpace.jsx# 个人空间（点赞/收藏/评论）
│   │   └── BackToTop.jsx    # 返回顶部按钮
│   ├── data/
│   │   └── inspirationData.js  # 图片数据（含AI标签）
│   ├── hooks/
│   │   └── useLocalStorage.js  # localStorage 持久化
│   ├── styles/
│   │   └── global.css       # 全局样式（暖色系设计系统）
│   ├── App.jsx              # 根组件
│   └── main.jsx             # 入口文件
├── index.html
├── vite.config.js
└── package.json
```

## 功能

- **全屏 HERO 首页**：大标题"建筑灵感 一点就通"，入场动画
- **瀑布流画廊**：图片不显示文字，hover 显示链接按钮和标题
- **详情弹窗**：图片放大拖拽、五维 AI 标签、AI 解析、相似推荐、原帖链接
- **个人空间**：点赞图片、收藏图片、评论历史
- **暖色系设计**：高级克制，卡片悬浮动效，按钮波纹效果

## 部署

```bash
npm run build
```

构建产物在 `dist/` 目录，可部署到任何静态托管服务（GitHub Pages、Vercel、Netlify 等）。
