import { useState } from 'react'
import { useCounterStore } from '../stores/counterStore.js'
import { useUserStore } from '../stores/userStore.js'

// 计数器组件（使用 Zustand store）
function CounterDisplay() {
  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)
  const decrement = useCounterStore((state) => state.decrement)
  const reset = useCounterStore((state) => state.reset)

  return (
    <div className="store-box">
      <h4>CounterDisplay 组件</h4>
      <p>从 store 读取的 count：<strong>{count}</strong></p>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button className="btn btn-secondary" onClick={decrement}>-</button>
        <button className="btn" onClick={increment}>+</button>
        <button className="btn btn-danger" onClick={reset}>重置</button>
      </div>
    </div>
  )
}

// 另一个计数器组件（演示多个组件共享同一 store）
function CounterDisplay2() {
  const count = useCounterStore((state) => state.count)
  const setValue = useCounterStore((state) => state.setValue)

  return (
    <div className="store-box">
      <h4>CounterDisplay2 组件（共享同一 store）</h4>
      <p>读取的 count：<strong>{count}</strong>（与上面的组件共享状态）</p>
      <input
        className="input"
        type="number"
        value={count}
        onChange={(e) => setValue(Number(e.target.value))}
        style={{ width: '120px' }}
      />
    </div>
  )
}

// 用户登录组件
function UserLogin() {
  const [username, setUsername] = useState('')
  const user = useUserStore((state) => state.user)
  const isLoggedIn = useUserStore((state) => state.isLoggedIn)
  const loading = useUserStore((state) => state.loading)
  const login = useUserStore((state) => state.login)
  const logout = useUserStore((state) => state.logout)

  const handleLogin = () => {
    if (!username.trim()) return
    login(username)
  }

  return (
    <div className="store-box">
      <h4>UserLogin 组件（异步操作）</h4>
      {!isLoggedIn ? (
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            className="input"
            placeholder="输入用户名登录..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ flex: 1 }}
          />
          <button className="btn" onClick={handleLogin} disabled={loading}>
            {loading ? '登录中...' : '登录'}
          </button>
        </div>
      ) : (
        <div>
          <p>👤 欢迎，<strong>{user.name}</strong>！登录时间：{user.loginTime}</p>
          <button className="btn btn-danger" onClick={logout}>登出</button>
        </div>
      )}
    </div>
  )
}

export default function ZustandView() {
  return (
    <div className="page">
      <h1 className="page-title">Zustand 状态管理</h1>
      <p className="page-desc">
        Zustand 是一个轻量级的状态管理库，通过 create 创建 store，组件通过 Hook 订阅状态。
      </p>

      <section className="section">
        <h2 className="section-title">
          <span className="tag">计数器</span> 多个组件共享状态
        </h2>
        <p className="section-desc">
          两个组件共享同一个 counter store，任意一个组件修改状态，另一个组件都会同步更新。
        </p>
        <div className="grid-2">
          <CounterDisplay />
          <CounterDisplay2 />
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-green">异步</span> 异步操作
        </h2>
        <p className="section-desc">
          Zustand 支持在 action 中进行异步操作，通过 loading 状态管理请求过程。
        </p>
        <UserLogin />
      </section>

      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-orange">对比</span> Zustand vs Context
        </h2>
        <div className="code-block">
{`// Zustand 创建 store
import { create } from 'zustand'

const useStore = create((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 }))
}))

// 组件中使用
function Component() {
  const count = useStore((s) => s.count)
  const increment = useStore((s) => s.increment)
  return <button onClick={increment}>{count}</button>
}`}
        </div>
      </section>

      <style>{`
        .store-box {
          border: 2px dashed #61dafb;
          border-radius: 8px;
          padding: 16px;
          background: #f0fbff;
        }
        .store-box h4 { margin-bottom: 8px; color: #20232a; }
        .store-box p { margin-bottom: 12px; }
      `}</style>
    </div>
  )
}
