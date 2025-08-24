import React, { useContext, useState } from 'react'
import Sidebar from '../components/Sidebar'
import { AuthContext } from '../App'

export default function AdminHome(){
  const { user, logout } = useContext(AuthContext)
  const [menu, setMenu] = useState('')

  return (
    <div className='app-root'>
      <Sidebar user={user} menu={menu} setMenu={setMenu} logout={logout} />
      <div className='main-panel'>
        <div className='main-card'>
          <h1>Incoming/Outgoing Letters</h1>
          {!menu && (
            <div className='cards-row'>
              <div className='info-card'>
                <div className='meta'>Letters</div>
                <h2>Incoming</h2>
                <div className='cta'>Encode/Manage Incoming Letters →</div>
              </div>
              <div className='info-card'>
                <div className='meta'>Letters</div>
                <h2>Outgoing</h2>
                <div className='cta'>Encode/Manage Outgoing Letters →</div>
              </div>
            </div>
          )}
          {menu === 'incoming' && (<div><h3>Incoming Letters</h3><p>Manage incoming letters here.</p></div>)}
          {menu === 'certs' && (<div><h3>Certificates & Clearances</h3><p>Manage certificates here.</p></div>)}
        </div>
      </div>
    </div>
  )
}
