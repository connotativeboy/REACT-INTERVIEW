import { create } from 'zustand'

// 创建用户 store
// 演示 Zustand 的异步操作和更复杂的状态管理
export const useUserStore = create((set) => ({
  user: null,
  isLoggedIn: false,
  loading: false,

  // 模拟异步登录
  login: async (username) => {
    set({ loading: true })
    // 模拟网络请求
    await new Promise((resolve) => setTimeout(resolve, 1000))
    set({
      user: { name: username, loginTime: new Date().toLocaleTimeString() },
      isLoggedIn: true,
      loading: false
    })
  },

  // 登出
  logout: () => {
    set({ user: null, isLoggedIn: false, loading: false })
  }
}))
