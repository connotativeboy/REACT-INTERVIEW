import { useEffect, useState } from 'react'
import { eventBus } from '../../utils/eventBus'

// EventBus 事件总线子组件
// 用于非父子关系的组件间通信
export default function EventBusChild() {
  const [receivedMessages, setReceivedMessages] = useState([])

  useEffect(() => {
    // 订阅事件
    const unsubscribe = eventBus.on('message', (message) => {
      setReceivedMessages((prev) => [...prev, message])
    })

    // 组件卸载时取消订阅
    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <div className="child-box">
      <h4>EventBusChild 子组件（事件总线）</h4>
      <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>
        订阅了 'message' 事件，接收来自其他组件（如兄弟组件）的消息
      </p>
      {receivedMessages.length === 0 ? (
        <p style={{ color: '#999', fontSize: '0.85rem' }}>暂无消息，请在其他组件发送</p>
      ) : (
        <ul className="log-list">
          {receivedMessages.map((msg, index) => (
            <li key={index}>📩 {msg}</li>
          ))}
        </ul>
      )}
      <style>{`
        .child-box {
          border: 2px dashed #61dafb;
          border-radius: 8px;
          padding: 16px;
          background: #f0fbff;
        }
        .child-box h4 { margin-bottom: 8px; color: #20232a; }
      `}</style>
    </div>
  )
}
