import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import HomeView from '../views/HomeView.jsx'
import CommunicationView from '../views/CommunicationView.jsx'
import LifecycleView from '../views/LifecycleView.jsx'
import HooksView from '../views/HooksView.jsx'
import ContextView from '../views/ContextView.jsx'
import ZustandView from '../views/ZustandView.jsx'
import AxiosView from '../views/AxiosView.jsx'
import NotFoundView from '../views/NotFoundView.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomeView /> },
      { path: 'communication', element: <CommunicationView /> },
      { path: 'lifecycle', element: <LifecycleView /> },
      { path: 'hooks', element: <HooksView /> },
      { path: 'context', element: <ContextView /> },
      { path: 'zustand', element: <ZustandView /> },
      { path: 'axios', element: <AxiosView /> },
      { path: '*', element: <NotFoundView /> }
    ]
  }
])

export default router
