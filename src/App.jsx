import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/communication', label: '组件通信' },
  { path: '/lifecycle', label: '生命周期' },
  { path: '/hooks', label: 'Hooks' },
  { path: '/context', label: 'Context' },
  { path: '/zustand', label: 'Zustand' },
  { path: '/axios', label: 'Axios' }
]

export default function App() {
  const location = useLocation()

  // 全局路由守卫 - 设置页面标题
  useEffect(() => {
    const current = navItems.find((item) => item.path === location.pathname)
    document.title = current ? `${current.label} - React 面试项目` : 'React 面试项目'
  }, [location.pathname])

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-inner">
          <NavLink to="/" className="logo">
            <span className="logo-icon">R</span>
            <span>React 面试项目</span>
          </NavLink>
          <nav className="nav">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>React 面试准备项目 · Vite + React Router + Zustand + Axios</p>
      </footer>
    </div>
  )
}
