import React, { useState } from 'react';
export default function SubmissionForm(){
  const [form,setForm]=useState({type:'pollution',details:'',lat:'',lon:''});
  const [status,setStatus]=useState(null);
  async function submit(e){
    e.preventDefault();
    const payload = {...form, timestamp: new Date().toISOString()};
    const res = await fetch('/.netlify/functions/submit', {method:'POST', body: JSON.stringify(payload)});
    if(res.ok) setStatus('Submitted');
    else setStatus('Error submitting');
  }
  return (<form className="card" onSubmit={submit}>
    <h3>Community Submission</h3>
    <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
      <option value="pollution">Pollution Report</option>
      <option value="green">Green Activity</option>
      <option value="water">Water Source</option>
    </select>
    <textarea placeholder="Details" value={form.details} onChange={e=>setForm({...form,details:e.target.value})}></textarea>
    <div style={{display:'flex',gap:8}}>
      <input placeholder="Latitude" value={form.lat} onChange={e=>setForm({...form,lat:e.target.value})}/>
      <input placeholder="Longitude" value={form.lon} onChange={e=>setForm({...form,lon:e.target.value})}/>
    </div>
    <button className="btn" type="submit">Submit</button>
    {status && <div className="small">{status}</div>}
  </form>);
}
