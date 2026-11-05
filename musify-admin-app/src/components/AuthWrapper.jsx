import React from 'react'
import { useAuth } from '../context/AuthContext'
import Login from './Login'

const AuthWrapper = ({ children }) => {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated()) {
    return <Login />
  }

  return children
}

export default AuthWrapper
