import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { authAPI } from '../services/supabase'

const initialState = {
  user: null,
  session: null,
  loading: true,
  error: null
}

const AUTH_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_USER: 'SET_USER',
  SET_SESSION: 'SET_SESSION',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SIGN_OUT: 'SIGN_OUT'
}

const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload }
    case AUTH_ACTIONS.SET_USER:
      return { ...state, user: action.payload, loading: false, error: null }
    case AUTH_ACTIONS.SET_SESSION:
      return { ...state, session: action.payload, user: action.payload?.user || null, loading: false, error: null }
    case AUTH_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false }
    case AUTH_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null }
    case AUTH_ACTIONS.SIGN_OUT:
      return { ...initialState, loading: false }
    default:
      return state
  }
}

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    let mounted = true

    const initializeAuth = async () => {
      try {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true })
        const session = await authAPI.getCurrentSession()
        
        if (mounted) {
          if (session) {
            dispatch({ type: AUTH_ACTIONS.SET_SESSION, payload: session })
          } else {
            dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false })
          }
        }
      } catch (error) {
        if (mounted) {
          dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message })
        }
      }
    }

    initializeAuth()

    const { data: { subscription } } = authAPI.onAuthStateChange((event, session) => {
      if (mounted) {
        switch (event) {
          case 'SIGNED_IN':
            dispatch({ type: AUTH_ACTIONS.SET_SESSION, payload: session })
            break
          case 'SIGNED_OUT':
            dispatch({ type: AUTH_ACTIONS.SIGN_OUT })
            break
          case 'TOKEN_REFRESHED':
            dispatch({ type: AUTH_ACTIONS.SET_SESSION, payload: session })
            break
          default:
            break
        }
      }
    })

    return () => {
      mounted = false
      subscription?.unsubscribe()
    }
  }, [])

  const signUp = async (email, password) => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true })
      dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR })
      
      const { data, error } = await authAPI.signUp(email, password)
      
      if (error) {
        dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message })
        return { success: false, error: error.message }
      }
      
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false })
      return { success: true, data }
      
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message })
      return { success: false, error: error.message }
    }
  }

  const signIn = async (email, password) => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true })
      dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR })
      
      const { data, error } = await authAPI.signIn(email, password)
      
      if (error) {
        dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message })
        return { success: false, error: error.message }
      }
      
      dispatch({ type: AUTH_ACTIONS.SET_SESSION, payload: data.session })
      return { success: true, data }
      
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message })
      return { success: false, error: error.message }
    }
  }

  const signOut = async () => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true })
      
      const { error } = await authAPI.signOut()
      
      if (error) {
        dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message })
        return { success: false, error: error.message }
      }
      
      dispatch({ type: AUTH_ACTIONS.SIGN_OUT })
      return { success: true }
      
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message })
      return { success: false, error: error.message }
    }
  }

  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR })
  }

  const value = {
    user: state.user,
    session: state.session,
    loading: state.loading,
    error: state.error,
    isAuthenticated: !!state.user,
    signUp,
    signIn,
    signOut,
    clearError
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuthContext = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}