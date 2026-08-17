import { useState } from 'react'
import LifecycleChild from '../components/lifecycle/LifecycleChild.jsx'

export default function LifecycleView() {
  const [showChild, setShowChild] = useState(true)
  const [name, setName] = useState('React')

  return (
    <div className="page">
      <h1 className="page-title">生命周期</h1>
      <p className="page-desc">
        函数组件中使用 useEffect 模拟类组件的生命周期（挂载、更新、卸载），并理解副作用的管理。
      </p>

      <section className="section">
        <h2 className="section-title">
          <span className="tag">useEffect</span> 模拟生命周期
        </h2>
        <p className="section-desc">
          useEffect 的三种用法：无依赖（每次渲染后）、空依赖（仅挂载）、带依赖（依赖变化时）。
          清理函数在组件卸载时执行，相当于 unmounted。
        </p>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => setShowChild((s) => !s)}>
            {showChild ? '卸载子组件' : '挂载子组件'}
          </button>
          <button className="btn btn-secondary" onClick={() => setName((n) => (n === 'React' ? 'Vue' : 'React'))}>
            修改 name 属性（当前：{name}）
          </button>
        </div>

        {showChild && <LifecycleChild name={name} />}
        {!showChild && (
          <p style={{ color: '#999' }}>子组件已卸载，观察控制台/日志中的清理函数执行</p>
        )}
      </section>

      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-green">对比</span> 类组件 vs 函数组件生命周期
        </h2>
        <div className="code-block">
{`// 类组件生命周期
class Example extends React.Component {
  componentDidMount() { /* 挂载后 */ }
  componentDidUpdate() { /* 更新后 */ }
  componentWillUnmount() { /* 卸载前 */ }
}

// 函数组件（useEffect 模拟）
useEffect(() => {
  // 挂载后 + 更新后
  return () => { /* 卸载前清理 */ }
}, []) // 空依赖 = 仅挂载时执行`}
        </div>
      </section>
    </div>
  )
}
