import { useState, useCallback } from 'react'

// 自定义 Hook：计数器
// 封装计数逻辑，可在多个组件中复用
export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback(() => setCount((c) => c + 1), [])
  const decrement = useCallback(() => setCount((c) => c - 1), [])
  const reset = useCallback(() => setCount(initialValue), [initialValue])
  const setValue = useCallback((value) => setCount(value), [])

  return {
    count,
    increment,
    decrement,
    reset,
    setValue
  }
}
