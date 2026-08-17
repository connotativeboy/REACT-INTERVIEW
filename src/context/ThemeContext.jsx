import { createContext, useContext, useState } from 'react'

// 创建 ThemeContext
// 用于跨层级传递主题状态
const ThemeContext = createContext(null)

// ThemeProvider 提供者组件
// 包裹需要共享主题状态的组件树
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  }

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// 自定义 Hook：使用主题
// 封装 useContext，方便组件使用
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme 必须在 ThemeProvider 内部使用')
  }
  return context
}
