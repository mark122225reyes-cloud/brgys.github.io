import React, { useContext, useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import { AuthContext } from '../App'

export default function SuperAdmin(){
  const { user, logout } = useContext(AuthContext)
  const [menu, setMenu] = useState('')
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({ username:'', password:'', role:'admin', name:'', contact:'', email:'', address:'', active:true })

  const fetchUsers = async () => {
    const res = await fetch('http://localhost:3001/api/users')
    const data = await res.json()
    setUsers(data)
  }

  useEffect(()=>{ fetchUsers() }, [])

  const submit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost:3001/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    if (res.ok){
      setForm({ username:'', password:'', role:'admin', name:'', contact:'', email:'', address:'', active:true })
      await fetchUsers()
      alert('Account created')
    } else {
      const msg = await res.json().catch(()=>({error:'Error'}))
      alert(msg.error || 'Error creating user')
    }
  }

  const toggle = async (u) => {
    await fetch(`http://localhost:3001/api/users/${u.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !u.active })
    })
    fetchUsers()
  }

  const remove = async (u) => {
    if (!confirm('Delete this user?')) return
    await fetch(`http://localhost:3001/api/users/${u.id}`, { method: 'DELETE' })
    fetchUsers()
  }

  return (
    <div className='app-root'>
      <Sidebar user={user} menu={menu} setMenu={setMenu} logout={logout} />
      <div className='main-panel'>
        <div className='main-card'>
          <h1>Super Admin</h1>

          {!menu && (
            <div className='cards-row'>
              <div className='info-card' onClick={()=>setMenu('create')} style={{cursor:'pointer'}}>
                <div className='meta'>Accounts</div>
                <h2>Create New Account</h2>
                <div className='cta'>Open form →</div>
              </div>
              <div className='info-card' onClick={()=>setMenu('manage')} style={{cursor:'pointer'}}>
                <div className='meta'>Accounts</div>
                <h2>Manage Accounts</h2>
                <div className='cta'>View & control →</div>
              </div>
            </div>
          )}

          {menu==='create' && (
            <div>
              <h3>Create New Account</h3>
              <form className='grid-form' onSubmit={submit}>
                <input placeholder='Full name' value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
                <input placeholder='Contact #' value={form.contact} onChange={e=>setForm({...form, contact:e.target.value})}/>
                <input placeholder='Email' value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
                <input placeholder='Address' value={form.address} onChange={e=>setForm({...form, address:e.target.value})}/>
                <input placeholder='Username' value={form.username} onChange={e=>setForm({...form, username:e.target.value})} required/>
                <input type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
                <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
                  <option value='admin'>Barangay Admin</option>
                  <option value='secretary'>Secretary</option>
                  <option value='treasurer'>Treasurer</option>
                </select>
                <label className='switch'>
                  <input type='checkbox' checked={form.active} onChange={e=>setForm({...form, active:e.target.checked})} />
                  <span>Active</span>
                </label>
                <button className='btn-primary' type='submit'>Submit</button>
              </form>
            </div>
          )}

          {menu==='manage' && (
            <div>
              <h3>Manage Accounts</h3>
              <table className='tbl'>
                <thead>
                  <tr><th>Name</th><th>Username</th><th>Role</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {users.filter(u=>u.role!=='superadmin').map(u=> (
                    <tr key={u.id}>
                      <td>{u.name || '-'}</td>
                      <td>{u.username}</td>
                      <td>{u.role}</td>
                      <td>{u.active? 'Active':'Inactive'}</td>
                      <td>
                        <button onClick={()=>toggle(u)}>{u.active? 'Deactivate':'Activate'}</button>
                        <button onClick={()=>remove(u)} style={{marginLeft:8, color:'#b00020'}}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
