import React, { useState } from 'react'
import { PublicRoute } from '../components/Auth/ProtectedRoute'
import LoginForm from '../components/Auth/LoginForm'
import RegisterForm from '../components/Auth/RegisterForm'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <PublicRoute>
      {isLogin ? (
        <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
      ) : (
        <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
      )}
    </PublicRoute>
  )
}

export default AuthPage