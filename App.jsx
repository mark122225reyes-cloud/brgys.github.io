  import React, { useEffect, useState } from 'react'
  import { Routes, Route, useNavigate } from 'react-router-dom'
  import Login from './pages/Login'
  import AdminHome from './pages/AdminHome'
  import SecretaryHome from './pages/SecretaryHome'
  import SuperAdmin from './pages/SuperAdmin'
  import Resolutions from './pages/Resolutions'
  import CommunicationsMonitoring from "./pages/CommunicationsMonitoring"
  import FinancialMonitoring from "./pages/FinancialMonitoring"
  import KpMonitoring from './pages/KpMonitoring'

  export const AuthContext = React.createContext()

  export default function App(){
    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(()=>{ 
      const saved = localStorage.getItem('user')
      if (saved) setUser(JSON.parse(saved))
    },[])

    const login = async (username, password) => {
      const res = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()
      if (data.success){
        setUser(data.user)
        localStorage.setItem('user', JSON.stringify(data.user))
        if (data.user.role === 'superadmin') navigate('/super')
        else if (data.user.role === 'admin') navigate('/admin')
        else navigate('/home')
        return { ok: true }
      }
      return { ok: false, message: data.message || 'Login failed' }
    }

    const logout = () => {
      setUser(null)
      localStorage.removeItem('user')
      navigate('/')
    }

    return (
      <AuthContext.Provider value={{ user, login, logout }}>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/super' element={<Require role='superadmin' user={user}><SuperAdmin/></Require>} />
          <Route path='/admin' element={<Require role='admin' user={user}><AdminHome/></Require>} />
          <Route path='/home' element={<Require role='nonadmin' user={user}><SecretaryHome/></Require>} />
          <Route path='/secretary/resolutions' element={<Require role='nonadmin' user={user}><Resolutions /></Require>} />
          <Route path='/secretary/communications' element={<Require role='nonadmin' user={user}><CommunicationsMonitoring /></Require>} />
          <Route path='/secretary/financial' element={<Require role='nonadmin' user={user}><FinancialMonitoring user={user} logout={logout} /></Require>} />
          <Route path='/secretary/kp' element={<Require role='nonadmin' user={user}><KpMonitoring user={user} logout={logout} /></Require>} />
          <Route path='*' element={<Login />} />
        </Routes>
      </AuthContext.Provider>
    )
  }

  function Require({ role, user, children }){
    if (!user) return <div style={{padding:40}}>Please log in. <a href='/'>Login</a></div>
    if (role === 'superadmin' && user.role !== 'superadmin') return <div style={{padding:40}}>Access denied.</div>
    if (role === 'admin' && user.role !== 'admin') return <div style={{padding:40}}>Access denied.</div>
    if (role === 'nonadmin' && (user.role === 'admin' || user.role === 'superadmin')) return <div style={{padding:40}}>Access denied.</div>
    return children
  }
