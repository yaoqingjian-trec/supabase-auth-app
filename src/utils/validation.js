// 表单验证工具函数

// 验证邮箱格式
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  const minLength = password.length >= 6
  const hasLetter = /[a-zA-Z]/.test(password)
  const hasNumber = /\d/.test(password)
  
  return {
    isValid: minLength && hasLetter && hasNumber,
    errors: {
      minLength: !minLength ? '密码至少需要6位字符' : null,
      hasLetter: !hasLetter ? '密码需要包含字母' : null,
      hasNumber: !hasNumber ? '密码需要包含数字' : null
    }
  }
}

export const validateConfirmPassword = (password, confirmPassword) => {
  return password === confirmPassword
}

// 通用表单验证
export const validateForm = (formData, rules) => {
  const errors = {}
  let isValid = true

  Object.keys(rules).forEach(field => {
    const value = formData[field]
    const rule = rules[field]

    if (rule.required && (!value || value.trim() === '')) {
      errors[field] = rule.message || `${field}是必填项`
      isValid = false
    } else if (value && rule.validator && !rule.validator(value)) {
      errors[field] = rule.message || `${field}格式不正确`
      isValid = false
    }
  })

  return { isValid, errors }
}