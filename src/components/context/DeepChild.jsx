import { useTheme } from '../../context/ThemeContext.jsx'

// 深层嵌套子组件
// 演示 Context 可以跨越多层组件传递数据，无需逐层 props 传递
export default function DeepChild() {
  const { theme, isDark } = useTheme()

  return (
    <div className={`deep-box ${isDark ? 'dark' : 'light'}`}>
      <h4>DeepChild 深层嵌套组件</h4>
      <p>
        我嵌套在多层组件之下，但通过 Context 直接获取到了主题：<strong>{theme}</strong>
      </p>
      <p style={{ fontSize: '0.8rem', color: '#888' }}>
        这就是 Context 的优势：避免 props 逐层传递（prop drilling）
      </p>
      <style>{`
        .deep-box {
          border: 2px dashed #fa8c16;
          border-radius: 8px;
          padding: 16px;
          margin-top: 12px;
          transition: all 0.3s;
        }
        .deep-box.dark { background: #2d2d2d; color: white; }
        .deep-box.light { background: #fff7e6; color: #20232a; }
        .deep-box h4 { margin-bottom: 8px; }
        .deep-box p { margin-bottom: 6px; }
      `}</style>
    </div>
  )
}
