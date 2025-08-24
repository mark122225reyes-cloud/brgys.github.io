import React, { useContext, useState } from 'react'
import { AuthContext } from '../App'

export default function Login() {
  const { login } = useContext(AuthContext)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    const res = await login(username.trim(), password.trim())
    if (!res.ok) setErr(res.message)
  }

  return (
    <div className='login-root'>
      <div className='login-left'>
        <h1>B35 Officials Login</h1>
        <p className='muted'>Enter your Credentials to access your account</p>
        <form onSubmit={submit} className='login-form'>
          <label>Username</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} placeholder='Enter your username' />
          <label>Password</label>
          <input type='password' value={password} onChange={e=>setPassword(e.target.value)} placeholder='Password' />
          <button className='btn-primary' type='submit'>Login</button>
          {err && <div className='error'>{err}</div>}
          <div className='hint'>
            <b>Default Super Admin:</b>
            <ul>
              <li>username: <code>superadmin</code></li>
              <li>password: <code>super123</code></li>
            </ul>
          </div>
        </form>
      </div>
      <div className='login-right'>
        <img src='/src/assets/hero.jpg' alt='hero'/>
      </div>
    </div>
  )
}
