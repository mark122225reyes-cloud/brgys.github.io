import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Sidebar({ user, menu, setMenu, logout }){
  const navigate = useNavigate()

  return (
    <div className='sidebar'>
      <div className='brand'>
        <img src='/src/assets/logo.png' alt='logo' />
        <div className='brand-title'>Barangay 35<br/>Management System</div>
      </div>
      <div className='search'>
        <input placeholder='Search' />
      </div>
      <div className='menu'>
        <MenuItem label='Dashboard' active={menu==='dashboard'} onClick={()=>{setMenu('dashboard'); navigate('/home')}} />
        {user?.role==='superadmin' && (
          <Dropdown title='Super Admin' items={[
            {k:'create',label:'Create New Account', path:'/super'},
            {k:'manage',label:'Manage Accounts', path:'/super'}
          ]} menu={menu} setMenu={setMenu} navigate={navigate}/>
        )}
        {user?.role==='admin' && (
          <Dropdown title='Admin' items={[
            {k:'incoming',label:'Incoming/Outgoing Letters', path:'/admin'},
            {k:'certs',label:'Barangay Certificates & Clearances', path:'/admin'}
          ]} menu={menu} setMenu={setMenu} navigate={navigate}/>
        )}
        {(user?.role==='secretary' || user?.role==='treasurer') && (
          <Dropdown title={user?.role==='secretary'?'Secretary':'Treasurer'} items={[
            {k:'res',label:'Resolutions & Legal Documents', path:'/secretary/resolutions'},
            {k:'comm',label:'Communications Monitoring', path:'/secretary/communications'},
            {k:'fin',label:'Financial Monitoring', path:'/secretary/financial'},
            {k:'kp',label:'KP / Lupon Monitoring', path:'/secretary/kp'} // ✅ New
          ]} menu={menu} setMenu={setMenu} navigate={navigate}/>
        )}
      </div>
      <div className='profile'>
        <div className='avatar'>{(user?.name || user?.username || '?').slice(0,1).toUpperCase()}</div>
        <div>
          <div className='name'>{user?.name || user?.username}</div>
          <div className='role'>{user?.role}</div>
        </div>
      </div>
      <div className='sidebar-bottom'>
        <button className='btn-ghost' onClick={logout}>Log out</button>
      </div>
    </div>
  )
}

function MenuItem({label,active,onClick}){
  return <div className={`menu-item ${active?'active':''}`} onClick={onClick}>{label}</div>
}

function Dropdown({title, items, menu, setMenu, navigate}){
  return (
    <div className='dropdown'>
      <div className='drop-title'>{title} <span className='caret'>▾</span></div>
      <div className='drop-items'>
        {items.map(it=> (
          <div key={it.k} className={`drop-item ${menu===it.k? 'active':''}`} 
            onClick={()=>{
              setMenu(it.k)
              if(it.path) navigate(it.path)  // ✅ navigate like Financial
            }}>
            {it.label}
          </div>
        ))}
      </div>
    </div>
  )
}
