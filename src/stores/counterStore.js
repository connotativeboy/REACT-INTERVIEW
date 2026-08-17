import { create } from 'zustand'

// 创建计数器 store
// Zustand 通过 create 创建 store，返回一个 Hook
export const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setValue: (value) => set({ count: value })
}))
