import { useTheme } from '../../context/ThemeContext.jsx'

// 使用 Context 的子组件
// 通过 useTheme 获取主题状态，无需逐层传递 props
export default function ThemeButton() {
  const { theme, toggleTheme, isDark } = useTheme()

  return (
    <div className={`theme-box ${isDark ? 'dark' : 'light'}`}>
      <h4>ThemeButton 子组件（使用 useContext）</h4>
      <p>当前主题：<strong>{theme === 'light' ? '☀️ 浅色' : '🌙 深色'}</strong></p>
      <button className="btn" onClick={toggleTheme}>切换主题</button>
      <style>{`
        .theme-box {
          border: 2px dashed #61dafb;
          border-radius: 8px;
          padding: 16px;
          transition: all 0.3s;
        }
        .theme-box.dark {
          background: #20232a;
          color: white;
          border-color: #61dafb;
        }
        .theme-box.light {
          background: #f0fbff;
          color: #20232a;
        }
        .theme-box h4 { margin-bottom: 8px; }
        .theme-box p { margin-bottom: 12px; }
      `}</style>
    </div>
  )
}
