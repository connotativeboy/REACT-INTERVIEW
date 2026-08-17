import { Link } from 'react-router-dom'

export default function NotFoundView() {
  return (
    <div className="page not-found">
      <div className="nf-code">404</div>
      <h1>页面不存在</h1>
      <p>您访问的页面不存在或已被移除。</p>
      <Link to="/" className="btn">返回首页</Link>
      <style>{`
        .not-found {
          text-align: center;
          padding: 60px 24px;
        }
        .nf-code {
          font-size: 5rem;
          font-weight: bold;
          color: #61dafb;
          margin-bottom: 16px;
        }
        .not-found h1 {
          margin-bottom: 12px;
          color: #20232a;
        }
        .not-found p {
          color: #888;
          margin-bottom: 24px;
        }
      `}</style>
    </div>
  )
}
