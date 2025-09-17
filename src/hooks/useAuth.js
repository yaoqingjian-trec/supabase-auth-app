import { useAuthContext } from '../contexts/AuthContext'

export const useAuth = () => {
  const context = useAuthContext()
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  
  return {
    user: context.user,
    session: context.session,
    isAuthenticated: context.isAuthenticated,
    loading: context.loading,
    error: context.error,
    signUp: context.signUp,
    signIn: context.signIn,
    signOut: context.signOut,
    clearError: context.clearError,
    isLoading: context.loading,
    hasError: !!context.error,
    isSignedIn: context.isAuthenticated
  }
}