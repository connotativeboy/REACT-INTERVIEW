import { useRef, useState } from 'react'
import PropsChild from '../components/communication/PropsChild.jsx'
import RefChild from '../components/communication/RefChild.jsx'
import EventBusChild from '../components/communication/EventBusChild.jsx'
import { eventBus } from '../utils/eventBus'

export default function CommunicationView() {
  // Props 通信示例状态
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('来自父组件的问候')

  // Ref 转发示例
  const refChildRef = useRef(null)

  // EventBus 发送消息
  const [busMessage, setBusMessage] = useState('')

  const handleIncrement = () => {
    setCount((c) => c + 1)
  }

  const handleReset = () => {
    setCount(0)
    setMessage('来自父组件的问候')
  }

  const sendBusMessage = () => {
    if (!busMessage.trim()) return
    eventBus.emit('message', busMessage)
    setBusMessage('')
  }

  return (
    <div className="page">
      <h1 className="page-title">组件通信</h1>
      <p className="page-desc">
        React 中组件间通信的多种方式，包括 Props 传参、回调函数、Ref 转发、EventBus 事件总线等。
      </p>

      {/* 1. Props 通信 */}
      <section className="section">
        <h2 className="section-title">
          <span className="tag">方式一</span> Props 传参 + 回调函数
        </h2>
        <p className="section-desc">
          父组件通过 props 向子组件传数据，子组件通过回调函数向父组件传数据（单向数据流）。
        </p>
        <div className="grid-2">
          <div>
            <h4 style={{ marginBottom: '8px' }}>父组件</h4>
            <p style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
              当前 count：<strong>{count}</strong>，message：<strong>{message}</strong>
            </p>
            <button className="btn" onClick={() => setMessage('父组件更新了消息！')}>
              更新父组件消息
            </button>
          </div>
          <PropsChild
            message={message}
            count={count}
            onIncrement={handleIncrement}
            onReset={handleReset}
          />
        </div>
      </section>

      {/* 2. Ref 转发 */}
      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-green">方式二</span> Ref 转发（forwardRef + useImperativeHandle）
        </h2>
        <p className="section-desc">
          父组件通过 ref 获取子组件内部的方法和 DOM，实现命令式通信。
        </p>
        <div className="grid-2">
          <div>
            <h4 style={{ marginBottom: '8px' }}>父组件</h4>
            <div className="btn-group" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button className="btn" onClick={() => refChildRef.current?.focusInput()}>
                聚焦子组件输入框
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => alert(`子组件当前值：${refChildRef.current?.getValue()}`)}
              >
                获取子组件值
              </button>
              <button className="btn btn-danger" onClick={() => refChildRef.current?.clearInput()}>
                清空子组件
              </button>
            </div>
          </div>
          <RefChild ref={refChildRef} />
        </div>
      </section>

      {/* 3. EventBus 事件总线 */}
      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-orange">方式三</span> EventBus 事件总线
        </h2>
        <p className="section-desc">
          通过事件总线实现非父子关系的组件间通信（订阅/发布模式）。
        </p>
        <div className="grid-2">
          <div>
            <h4 style={{ marginBottom: '8px' }}>发送消息</h4>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                className="input"
                placeholder="输入要发送的消息..."
                value={busMessage}
                onChange={(e) => setBusMessage(e.target.value)}
                style={{ flex: 1 }}
              />
              <button className="btn" onClick={sendBusMessage}>发送</button>
            </div>
          </div>
          <EventBusChild />
        </div>
      </section>
    </div>
  )
}
