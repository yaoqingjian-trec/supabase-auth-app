import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { validateEmail, validatePassword, validateConfirmPassword } from '../../utils/validation'

const RegisterForm = ({ onSwitchToLogin }) => {
  const { signUp, loading, error, clearError } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '' })
  const [validationErrors, setValidationErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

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
    } else {
      const passwordValidation = validatePassword(formData.password)
      if (!passwordValidation.isValid) {
        const errorMessages = Object.values(passwordValidation.errors).filter(Boolean)
        errors.password = errorMessages[0]
      }
    }
    
    if (!formData.confirmPassword) {
      errors.confirmPassword = '请确认密码'
    } else if (!validateConfirmPassword(formData.password, formData.confirmPassword)) {
      errors.confirmPassword = '两次输入的密码不一致'
    }
    
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setSuccessMessage('')
    clearError()
    
    const result = await signUp(formData.email, formData.password)
    
    if (result.success) {
      setSuccessMessage('注册成功！请检查您的邮箱并点击验证链接。')
      setFormData({ email: '', password: '', confirmPassword: '' })
    }
  }

  return (
    <div className="auth-form-container">
      <div className="auth-form">
        <h2>用户注册</h2>
        
        {successMessage && <div className="success-message">{successMessage}</div>}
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
              placeholder="至少6位，包含字母和数字"
              disabled={loading}
            />
            {validationErrors.password && <span className="field-error">{validationErrors.password}</span>}
          </div>
          
          <div className="form-group">
            <label>确认密码</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={validationErrors.confirmPassword ? 'error' : ''}
              placeholder="请再次输入密码"
              disabled={loading}
            />
            {validationErrors.confirmPassword && <span className="field-error">{validationErrors.confirmPassword}</span>}
          </div>
          
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? '注册中...' : '注册'}
          </button>
        </form>
        
        <div className="auth-switch">
          <p>
            已有账户？
            <button type="button" className="link-button" onClick={onSwitchToLogin} disabled={loading}>
              立即登录
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterForm