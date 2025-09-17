import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { validateEmail } from '../../utils/validation'

const LoginForm = ({ onSwitchToRegister }) => {
  const { signIn, loading, error, clearError } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [validationErrors, setValidationErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) clearError()
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.email) {
      errors.email = '请输入邮箱地址'
    } else if (!validateEmail(formData.email)) {
      errors.email = '请输入有效的邮箱地址'
    }
    
    if (!formData.password) {
      errors.password = '请输入密码'
    }
    
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    clearError()
    await signIn(formData.email, formData.password)
  }

  return (
    <div className="auth-form-container">
      <div className="auth-form">
        <h2>用户登录</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>邮箱地址</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={validationErrors.email ? 'error' : ''}
              placeholder="请输入您的邮箱地址"
              disabled={loading}
            />
            {validationErrors.email && <span className="field-error">{validationErrors.email}</span>}
          </div>
          
          <div className="form-group">
            <label>密码</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={validationErrors.password ? 'error' : ''}
              placeholder="请输入您的密码"
              disabled={loading}
            />
            {validationErrors.password && <span className="field-error">{validationErrors.password}</span>}
          </div>
          
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? '登录中...' : '登录'}
          </button>
        </form>
        
        <div className="auth-switch">
          <p>
            还没有账户？
            <button type="button" className="link-button" onClick={onSwitchToRegister} disabled={loading}>
              立即注册
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginForm