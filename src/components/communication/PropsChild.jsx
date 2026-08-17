// Props 传参子组件
// 父组件通过 props 向子组件传递数据
// 子组件通过回调函数向父组件传递数据
export default function PropsChild({ message, count, onIncrement, onReset }) {
  return (
    <div className="child-box">
      <h4>PropsChild 子组件</h4>
      <p>从父组件接收的 message：<strong>{message}</strong></p>
      <p>从父组件接收的 count：<strong>{count}</strong></p>
      <div className="btn-group">
        <button className="btn" onClick={onIncrement}>向父组件发送 +1</button>
        <button className="btn btn-secondary" onClick={onReset}>重置</button>
      </div>
      <style>{`
        .child-box {
          border: 2px dashed #61dafb;
          border-radius: 8px;
          padding: 16px;
          background: #f0fbff;
        }
        .child-box h4 { margin-bottom: 8px; color: #20232a; }
        .child-box p { margin-bottom: 6px; font-size: 0.9rem; }
        .btn-group { display: flex; gap: 8px; margin-top: 8px; }
      `}</style>
    </div>
  )
}
