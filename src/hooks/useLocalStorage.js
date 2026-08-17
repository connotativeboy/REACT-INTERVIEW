import { useState, useEffect } from 'react'

// 自定义 Hook：localStorage 持久化
// 将状态同步到 localStorage，实现数据持久化
export function useLocalStorage(key, initialValue) {
  // 初始化时从 localStorage 读取
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch (error) {
      console.error('读取 localStorage 失败:', error)
      return initialValue
    }
  })

  // 值变化时同步到 localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('写入 localStorage 失败:', error)
    }
  }, [key, value])

  return [value, setValue]
}
