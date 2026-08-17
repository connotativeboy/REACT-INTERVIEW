import { forwardRef, useImperativeHandle, useRef, useState } from 'react'

// Ref 转发子组件
// 父组件通过 ref 获取子组件内部的方法和 DOM
// useImperativeHandle 自定义暴露给父组件的实例值
const RefChild = forwardRef(function RefChild(props, ref) {
  const inputRef = useRef(null)
  const [value, setValue] = useState('')

  // 自定义暴露给父组件的实例值
  useImperativeHandle(ref, () => ({
    // 聚焦输入框
    focusInput: () => {
      inputRef.current.focus()
    },
    // 获取当前值
    getValue: () => value,
    // 清空输入框
    clearInput: () => {
      setValue('')
      inputRef.current.value = ''
    }
  }))

  return (
    <div className="child-box">
      <h4>RefChild 子组件（forwardRef + useImperativeHandle）</h4>
      <input
        ref={inputRef}
        className="input"
        placeholder="输入内容..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ width: '100%', marginBottom: '8px' }}
      />
      <p style={{ fontSize: '0.85rem', color: '#888' }}>
        父组件可以通过 ref 调用 focusInput / getValue / clearInput 方法
      </p>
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
})

export default RefChild
