import { useEffect, useRef, useState } from 'react'

// 生命周期子组件
// 演示函数组件中 useEffect 模拟生命周期
export default function LifecycleChild({ name }) {
  const [count, setCount] = useState(0)
  const [logs, setLogs] = useState([])
  const isFirstRender = useRef(true)

  // 模拟 mounted + updated（每次渲染后执行）
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      addLog('🟢 useEffect（挂载后）执行 - 相当于 mounted')
    } else {
      addLog('🔄 useEffect（更新后）执行 - 相当于 updated')
    }
  })

  // 模拟 mounted（仅挂载时执行一次）
  useEffect(() => {
    addLog('🔵 useEffect 空依赖（仅挂载时）执行 - 相当于 mounted')
    // 模拟定时器
    const timer = setInterval(() => {
      addLog('⏰ 定时器触发（挂载时创建）')
    }, 10000)
    // 模拟 unmounted（组件卸载时清理）
    return () => {
      addLog('🔴 useEffect 清理函数执行 - 相当于 unmounted')
      clearInterval(timer)
    }
  }, [])

  // 依赖 name 变化时执行
  useEffect(() => {
    if (!isFirstRender.current) {
      addLog(`🟡 useEffect 依赖 name 变化执行 - 相当于 watch(name)`)
    }
  }, [name])

  const addLog = (msg) => {
    setLogs((prev) => [...prev, `${new Date().toLocaleTimeString()} - ${msg}`])
  }

  return (
    <div className="child-box">
      <h4>LifecycleChild 子组件</h4>
      <p style={{ marginBottom: '8px' }}>
        接收的 name：<strong>{name}</strong>，内部 count：<strong>{count}</strong>
      </p>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button className="btn" onClick={() => setCount((c) => c + 1)}>更新内部状态</button>
      </div>
      <div className="log-box">
        <h5 style={{ marginBottom: '6px', color: '#555' }}>生命周期日志：</h5>
        <ul className="log-list">
          {logs.map((log, index) => (
            <li key={index}>{log}</li>
          ))}
        </ul>
      </div>
      <style>{`
        .child-box {
          border: 2px dashed #61dafb;
          border-radius: 8px;
          padding: 16px;
          background: #f0fbff;
        }
        .child-box h4 { margin-bottom: 8px; color: #20232a; }
        .log-box {
          max-height: 200px;
          overflow-y: auto;
          background: #fff;
          border-radius: 6px;
          padding: 8px;
        }
      `}</style>
    </div>
  )
}
