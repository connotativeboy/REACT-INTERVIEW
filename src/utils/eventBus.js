// 简单的 EventBus 事件总线实现
// 用于组件间通信（非父子关系的组件）
class EventBus {
  constructor() {
    this.events = {}
  }

  // 订阅事件
  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = []
    }
    this.events[eventName].push(callback)
    return () => this.off(eventName, callback)
  }

  // 取消订阅
  off(eventName, callback) {
    if (!this.events[eventName]) return
    this.events[eventName] = this.events[eventName].filter((cb) => cb !== callback)
  }

  // 触发事件
  emit(eventName, ...args) {
    if (!this.events[eventName]) return
    this.events[eventName].forEach((callback) => callback(...args))
  }

  // 清除所有事件
  clear() {
    this.events = {}
  }
}

// 导出单例
export const eventBus = new EventBus()
