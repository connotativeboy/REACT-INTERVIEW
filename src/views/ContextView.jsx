import { ThemeProvider } from '../context/ThemeContext.jsx'
import ThemeButton from '../components/context/ThemeButton.jsx'
import DeepChild from '../components/context/DeepChild.jsx'

export default function ContextView() {
  return (
    <div className="page">
      <h1 className="page-title">Context</h1>
      <p className="page-desc">
        Context 用于跨层级传递数据，配合 useContext Hook 使用，避免 props 逐层传递（prop drilling）。
      </p>

      <section className="section">
        <h2 className="section-title">
          <span className="tag">Context</span> 主题切换示例
        </h2>
        <p className="section-desc">
          ThemeProvider 提供主题状态，任意层级的子组件都可以通过 useTheme 获取和修改主题。
        </p>

        <ThemeProvider>
          <ThemeButton />
          <DeepChild />
        </ThemeProvider>
      </section>

      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-green">对比</span> Context vs Props 逐层传递
        </h2>
        <div className="code-block">
{`// 使用 Context（推荐）
// 1. 创建 Context
const ThemeContext = createContext(null)

// 2. 提供者包裹
<ThemeContext.Provider value={theme}>
  <App />
</ThemeContext.Provider>

// 3. 任意层级使用
const { theme } = useContext(ThemeContext)

// 不使用 Context（prop drilling）
<App theme={theme}>
  <Header theme={theme}>
    <Button theme={theme}>  // 每层都要传递
`}
        </div>
      </section>
    </div>
  )
}
