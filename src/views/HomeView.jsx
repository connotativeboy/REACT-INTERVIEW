import { Link } from 'react-router-dom'

const features = [
  {
    path: '/communication',
    title: '组件通信',
    desc: 'Props 传参、回调函数、Ref 转发、EventBus 事件总线等多种组件间通信方式',
    icon: '💬'
  },
  {
    path: '/lifecycle',
    title: '生命周期',
    desc: 'useEffect 模拟挂载、更新、卸载等生命周期，理解函数组件的副作用管理',
    icon: '🔄'
  },
  {
    path: '/hooks',
    title: 'Hooks',
    desc: 'useState、useReducer、自定义 Hooks，掌握 React 状态与逻辑复用',
    icon: '🎣'
  },
  {
    path: '/context',
    title: 'Context',
    desc: 'Context 跨层级传值，配合 useContext 实现全局状态共享',
    icon: '🌐'
  },
  {
    path: '/zustand',
    title: 'Zustand 状态管理',
    desc: '轻量级状态管理库，创建 store、订阅状态、异步操作',
    icon: '📦'
  },
  {
    path: '/axios',
    title: 'Axios 请求',
    desc: '封装请求工具、拦截器、错误处理，管理 API 请求',
    icon: '🌍'
  }
]

export default function HomeView() {
  return (
    <div className="page">
      <h1 className="page-title">React 面试准备项目</h1>
      <p className="page-desc">
        这是一个用于 React 面试准备的示例项目，涵盖了 React 核心知识点。通过实际代码演示，帮助你深入理解 React 的各种特性。
      </p>

      <div className="grid-2">
        {features.map((feature) => (
          <Link to={feature.path} key={feature.path} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        .feature-card {
          display: flex;
          gap: 16px;
          padding: 20px;
          border: 1px solid #e8e8e8;
          border-radius: 10px;
          text-decoration: none;
          color: inherit;
          background: #fafbfc;
          transition: all 0.2s;
        }
        .feature-card:hover {
          border-color: #61dafb;
          box-shadow: 0 4px 12px rgba(97, 218, 251, 0.2);
          transform: translateY(-2px);
        }
        .feature-icon {
          font-size: 2rem;
        }
        .feature-card h3 {
          margin-bottom: 6px;
          color: #20232a;
        }
        .feature-card p {
          color: #666;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  )
}
