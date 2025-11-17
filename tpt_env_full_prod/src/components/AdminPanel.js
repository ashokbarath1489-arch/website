import React, { useState } from 'react';
export default function AdminPanel(){
  const [pass,setPass]=useState(''); const [authed,setAuthed]=useState(false); const [msg,setMsg]=useState('');
  function login(e){ e.preventDefault(); const ADMIN = process.env.REACT_APP_ADMIN_PASSWORD || 'admin123'; if(pass===ADMIN){ setAuthed(true); setMsg('Welcome'); } else setMsg('Invalid'); }
  async function uploadExample(){
    // Placeholder: call a function to upload report; in Netlify use API to commit files
    const payload = { type:'report', title:'Soil Summary', timestamp:new Date().toISOString(), reportId: 'R-'+Date.now() };
    const res = await fetch('/.netlify/functions/submit',{method:'POST', body: JSON.stringify(payload)});
    if(res.ok) alert('Report submitted to repository via function'); else alert('Upload failed');
  }
  if(!authed) return (<form className="card" onSubmit={login}><h3>Admin Login</h3><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password"/><button className="btn" type="submit">Login</button><div className="small">{msg}</div></form>);
  return (<div className="card"><h3>Admin Panel</h3><button className="btn" onClick={uploadExample}>Upload sample report</button></div>);
}
