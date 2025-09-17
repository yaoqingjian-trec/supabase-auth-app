import React from 'react'
import { useAuth } from '../hooks/useAuth'

const Dashboard = () => {
  const { user, signOut, loading } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>正在加载...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>用户面板</h1>
          <div className="user-info">
            <span>欢迎, {user?.email}</span>
            <button className="logout-button" onClick={handleSignOut} disabled={loading}>
              退出登录
            </button>
          </div>
        </div>
      </header>

      <main>
        <div className="welcome-card">
          <h2>🎉 欢迎使用 Supabase 认证系统</h2>
          <p>您已成功登录！</p>
          
          <div style={{ textAlign: 'left', marginTop: '30px' }}>
            <h3>用户信息:</h3>
            <p><strong>用户ID:</strong> {user?.id}</p>
            <p><strong>邮箱:</strong> {user?.email}</p>
            <p><strong>邮箱验证:</strong> {user?.email_confirmed_at ? '✅ 已验证' : '❌ 未验证'}</p>
            <p><strong>注册时间:</strong> {user?.created_at ? new Date(user.created_at).toLocaleString('zh-CN') : 'N/A'}</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', padding: '20px' }}>
          <div className="feature-card">
            <h3>🔐 安全认证</h3>
            <p>使用 Supabase 提供的安全认证系统。</p>
          </div>
          
          <div className="feature-card">
            <h3>📧 邮箱验证</h3>
            <p>自动发送验证邮件，确保邮箱真实性。</p>
          </div>
          
          <div className="feature-card">
            <h3>🚀 现代化架构</h3>
            <p>React + Supabase 现代化技术栈。</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard