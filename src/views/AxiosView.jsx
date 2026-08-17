import { useState } from 'react'
import { http } from '../utils/request.js'

export default function AxiosView() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [logs, setLogs] = useState([])

  const addLog = (msg) => {
    setLogs((prev) => [...prev, `${new Date().toLocaleTimeString()} - ${msg}`])
  }

  // GET 请求
  const fetchPosts = async () => {
    setLoading(true)
    setError('')
    try {
      addLog('🚀 发起 GET 请求获取文章列表...')
      const data = await http.get('/posts', { _limit: 5 })
      setPosts(data)
      addLog(`✅ 获取成功，共 ${data.length} 篇文章`)
    } catch (err) {
      setError(err.message)
      addLog(`❌ 请求失败: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  // POST 请求
  const createPost = async () => {
    setLoading(true)
    setError('')
    try {
      addLog('🚀 发起 POST 请求创建文章...')
      const data = await http.post('/posts', {
        title: 'React 面试项目',
        body: '这是一篇通过 Axios POST 请求创建的文章',
        userId: 1
      })
      addLog(`✅ 创建成功，新文章 ID: ${data.id}`)
      setPosts((prev) => [data, ...prev])
    } catch (err) {
      setError(err.message)
      addLog(`❌ 请求失败: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  // 模拟错误请求
  const fetchError = async () => {
    setLoading(true)
    setError('')
    try {
      addLog('🚀 发起请求访问不存在的资源...')
      await http.get('/nonexistent-endpoint')
    } catch (err) {
      setError(err.message)
      addLog(`❌ 请求失败（预期错误）: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <h1 className="page-title">Axios 请求</h1>
      <p className="page-desc">
        封装 Axios 请求工具，演示请求/响应拦截器、GET/POST 请求、错误处理等。
        数据来自 jsonplaceholder 免费测试 API。
      </p>

      <section className="section">
        <h2 className="section-title">
          <span className="tag">请求</span> 操作按钮
        </h2>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn" onClick={fetchPosts} disabled={loading}>
            {loading ? '请求中...' : 'GET 获取文章'}
          </button>
          <button className="btn btn-secondary" onClick={createPost} disabled={loading}>
            POST 创建文章
          </button>
          <button className="btn btn-danger" onClick={fetchError} disabled={loading}>
            模拟错误请求
          </button>
        </div>
      </section>

      {error && (
        <div className="error-box">
          <strong>错误信息：</strong>{error}
        </div>
      )}

      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-green">数据</span> 文章列表
        </h2>
        {posts.length === 0 ? (
          <p style={{ color: '#999' }}>暂无数据，请点击上方按钮发起请求</p>
        ) : (
          <ul className="post-list">
            {posts.map((post) => (
              <li key={post.id}>
                <strong>#{post.id}</strong> {post.title}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="section">
        <h2 className="section-title">
          <span className="tag tag-orange">日志</span> 请求日志
        </h2>
        <ul className="log-list">
          {logs.map((log, index) => (
            <li key={index}>{log}</li>
          ))}
        </ul>
      </section>

      <style>{`
        .error-box {
          background: #fff2f0;
          border: 1px solid #ffccc7;
          color: #cf1322;
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 16px;
        }
        .post-list {
          list-style: none;
          padding: 0;
        }
        .post-list li {
          padding: 8px 12px;
          margin-bottom: 6px;
          background: #fafbfc;
          border: 1px solid #e8e8e8;
          border-radius: 6px;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  )
}
