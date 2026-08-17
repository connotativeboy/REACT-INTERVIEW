import { useState } from 'react'
import { useCounter } from '../hooks/useCounter.js'
import { useMousePosition } from '../hooks/useMousePosition.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useDebounce } from '../hooks/useDebounce.js'

export default function HooksView() {
  // 使用自定义 Hook：计数器
  const counter = useCounter(0)

  // 使用自定义 Hook：鼠标位置
  const mousePosition = useMousePosition()

  // 使用自定义 Hook：localStorage 持久化
  const [storedName, setStoredName] = useLocalStorage('user-name', '默认用户')

  // 使用自定义 Hook：防抖
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput, 500)

  return (
    <div className="page">
      <h1 className="page-title">Hooks</h1>
      <p className="page-desc">
        React 内置 Hooks 与自定义 Hooks 的使用，实现状态管理与逻辑复用。
      </p>

      {/* 1. 自定义 Hook：计数器 */}
      <section className="section">
        <h2 className="section-title">
          <span className="tag">useCounter</span> 自定义计数器 Hook
        </h2>
        <p className="section-desc">封装计数逻辑，可在多个组件中复用。</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="btn btn-secondary" onClick={counter.decrement}>-</button>
          <strong style={{ fontSize: '1.5rem', minWidth: '40px', textAlign: 'center' }}>
            {counter.count}
          </strong>
          <button className="btn" onClick={counter.increment}>+</button>
          <button className="btn btn-danger" onClick={counter.reset}>重置</button>
        </div>
      </section>

      {/* 2. 自定义 Hook：鼠标位置 */}
      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-green">useMousePosition</span> 鼠标位置 Hook
        </h2>
        <p className="section-desc">监听鼠标移动，实时返回鼠标坐标。</p>
        <div className="code-block">
          X: {mousePosition.x}px &nbsp;|&nbsp; Y: {mousePosition.y}px
        </div>
      </section>

      {/* 3. 自定义 Hook：localStorage 持久化 */}
      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-orange">useLocalStorage</span> localStorage 持久化 Hook
        </h2>
        <p className="section-desc">状态自动同步到 localStorage，刷新页面后数据仍然保留。</p>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            className="input"
            value={storedName}
            onChange={(e) => setStoredName(e.target.value)}
            placeholder="输入用户名..."
            style={{ flex: 1 }}
          />
          <span style={{ fontSize: '0.85rem', color: '#888' }}>
            已保存：<strong>{storedName}</strong>
          </span>
        </div>
      </section>

      {/* 4. 自定义 Hook：防抖 */}
      <section className="section">
        <h2 className="section-title">
          <span className="tag">useDebounce</span> 防抖 Hook
        </h2>
        <p className="section-desc">输入停止 500ms 后才更新值，常用于搜索场景。</p>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            className="input"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="输入搜索内容..."
            style={{ flex: 1 }}
          />
          <span style={{ fontSize: '0.85rem', color: '#888' }}>
            防抖后值：<strong>{debouncedSearch || '（等待输入）'}</strong>
          </span>
        </div>
      </section>
    </div>
  )
}
