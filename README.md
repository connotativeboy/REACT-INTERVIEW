# React 面试准备项目

这是一个用于 React 面试准备的示例项目，涵盖了 React 核心知识点。通过实际代码演示，帮助你深入理解 React 的各种特性。

## 技术栈

- **React 18** - UI 框架
- **Vite** - 构建工具
- **React Router v6** - 路由管理
- **Zustand** - 状态管理
- **Axios** - HTTP 请求

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 项目结构

```
react-interview/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # 入口文件
    ├── App.jsx               # 根组件（导航布局）
    ├── style.css             # 全局样式
    ├── router/
    │   └── index.jsx         # 路由配置
    ├── views/                # 页面组件
    │   ├── HomeView.jsx      # 首页
    │   ├── CommunicationView.jsx  # 组件通信
    │   ├── LifecycleView.jsx      # 生命周期
    │   ├── HooksView.jsx          # Hooks
    │   ├── ContextView.jsx        # Context
    │   ├── ZustandView.jsx        # Zustand 状态管理
    │   ├── AxiosView.jsx          # Axios 请求
    │   └── NotFoundView.jsx       # 404 页面
    ├── components/           # 组件
    │   ├── communication/    # 通信相关组件
    │   ├── lifecycle/        # 生命周期相关组件
    │   └── context/          # Context 相关组件
    ├── hooks/                # 自定义 Hooks
    │   ├── useCounter.js
    │   ├── useMousePosition.js
    │   ├── useLocalStorage.js
    │   └── useDebounce.js
    ├── context/              # Context 定义
    │   └── ThemeContext.jsx
    ├── stores/               # Zustand store
    │   ├── counterStore.js
    │   └── userStore.js
    └── utils/
        ├── request.js        # Axios 封装
        └── eventBus.js       # 事件总线
```

## 功能模块

### 1. 组件通信
- **Props 传参 + 回调函数**：父组件通过 props 传数据，子组件通过回调传数据
- **Ref 转发**：forwardRef + useImperativeHandle 实现命令式通信
- **EventBus 事件总线**：非父子组件间的订阅/发布通信

### 2. 生命周期
- 使用 useEffect 模拟类组件的挂载、更新、卸载生命周期
- 理解 useEffect 的三种用法（无依赖、空依赖、带依赖）
- 清理函数在组件卸载时的作用

### 3. Hooks
- **useCounter**：自定义计数器 Hook
- **useMousePosition**：鼠标位置监听 Hook
- **useLocalStorage**：localStorage 持久化 Hook
- **useDebounce**：防抖 Hook

### 4. Context
- 创建 Context 和 Provider
- 使用 useContext 跨层级获取数据
- 对比 Context vs Props 逐层传递（prop drilling）

### 5. Zustand 状态管理
- 创建 store 和订阅状态
- 多个组件共享状态
- 异步操作（登录模拟）

### 6. Axios 请求
- 封装请求工具（request.js）
- 请求/响应拦截器
- GET/POST 请求
- 错误处理
- 使用 jsonplaceholder 免费测试 API

## 面试要点

### React 核心概念
- 组件化开发
- 单向数据流
- 状态管理
- 生命周期

### Hooks 规则
1. 只能在函数组件或自定义 Hook 中调用
2. 只能在顶层调用，不能在循环、条件或嵌套函数中调用
3. 自定义 Hook 以 `use` 开头

### 组件通信方式
1. Props（父 → 子）
2. 回调函数（子 → 父）
3. Context（跨层级）
4. Ref（命令式）
5. EventBus（非父子）
6. 状态管理库（全局）

### 性能优化
- useMemo / useCallback
- React.memo
- 懒加载（React.lazy）
- 虚拟列表

## 对比 Vue 项目

本项目与 `vue-interview` 项目功能对等，方便对比学习：

| 功能 | Vue 项目 | React 项目 |
|------|---------|-----------|
| 组件通信 | Props/Provide/EventBus/v-model | Props/Ref/Context/EventBus |
| 生命周期 | onMounted/onUpdated/onUnmounted | useEffect |
| 组合式函数 | composables | 自定义 Hooks |
| 状态管理 | Pinia | Zustand |
| 请求 | Axios | Axios |
