import React, { useState, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import air from '../data/air.json';
import water from '../data/water.json';
import soil from '../data/soil_samples.geojson';
import biodiversity from '../data/biodiversity.json';
import green from '../data/green_cover.geojson';
import SubmissionForm from './components/SubmissionForm';
import AdminPanel from './components/AdminPanel';
import html2canvas from 'html2canvas';

export default function App(){
  const [lang,setLang]=useState('en');
  const mapRef = useRef();
  function t(en,ta){ return lang==='en'?en:ta; }

  // CSV download helper
  function downloadCSV(filename, rows){
    const headers = Object.keys(rows[0]||{});
    const csv = [headers.join(','), ...rows.map(r=>headers.map(h=>r[h]).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
  }

  async function downloadMapPNG(){
    const el = document.getElementById('capture-area');
    const canvas = await html2canvas(el);
    const data = canvas.toDataURL('image/png');
    const a = document.createElement('a'); a.href=data; a.download='map_capture.png'; a.click();
  }

  return (<div>
    <header className="header"><div style={{display:'flex',flexDirection:'column'}}><strong>{t('Tirupathur Environmental Portal','திருப்பத்தூர் சுற்றுச்சூழல் தளம்')}</strong><span className="small">{t('Open data for community & researchers','சமுதாயத்திற்கும் ஆய்வாளர்களுக்கும் திறந்த தரவுகள்')}</span></div><div><button className="btn" onClick={()=>setLang(lang==='en'?'ta':'en')}>{t('தமிழ்','English')}</button></div></header>
    <div className="container">
      <div className="card" id="capture-area">
        <h3>{t('Air Quality','காற்று தரம்')}</h3>
        <div className="small">Stations: {air.stations.length} — Latest sample: {air.stations[0].date}</div>
        <div style={{display:'flex',gap:12,marginTop:8}}>
          {air.stations.map(s=>(<div key={s.id} style={{padding:8,border:'1px solid #e2e8f0',borderRadius:8}}><strong>{s.pm25}</strong><div className="small">{s.id}</div></div>))}
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={()=>downloadCSV('air_samples.csv', air.stations)}>Download CSV</button>
        </div>
      </div>

      <div className="card">
        <h3>{t('Water Quality','நீர் தரம்')}</h3>
        <div className="small">Samples: {water.samples.length}</div>
        <table style={{width:'100%',marginTop:8,borderCollapse:'collapse'}}><thead><tr><th>ID</th><th>Location</th><th>pH</th><th>EC</th><th>WQI</th></tr></thead><tbody>
          {water.samples.map(s=>(<tr key={s.id}><td>{s.id}</td><td>{s.location}</td><td>{s.pH}</td><td>{s.EC_uS_per_cm}</td><td>{s.WQI}</td></tr>))}
        </tbody></table>
        <div style={{marginTop:8}}><button className="btn" onClick={()=>downloadCSV('water_samples.csv', water.samples)}>Download CSV</button></div>
      </div>

      <div className="card">
        <h3>{t('Soil Health','மண் ஆரோக்கியம்')}</h3>
        <div className="small">Samples: {soil.features.length}</div>
        <div style={{height:420}} className="map-area">
          <MapContainer center={[12.515,78.539]} zoom={12} style={{height:'100%'}} whenCreated={map=>mapRef.current=map}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <GeoJSON data={soil} />
          </MapContainer>
        </div>
        <div style={{marginTop:8}}>
          <button className="btn" onClick={()=>downloadCSV('soil_samples.csv', soil.features.map(f=>({id:f.properties.id,lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0],soc:f.properties.soc,pH:f.properties.pH,EC:f.properties.EC})))}>Download CSV</button>
          <button style={{marginLeft:8}} className="btn" onClick={downloadMapPNG}>Download Map PNG</button>
        </div>
      </div>

      <div className="card">
        <h3>{t('Biodiversity','உயிரியல் பல்வகைதன்மை')}</h3>
        <ul>
          {biodiversity.species.map((s,i)=>(<li key={i}>{s.group} — {s.common} ({s.scientific})</li>))}
        </ul>
        <div style={{marginTop:8}}><button className="btn" onClick={()=>downloadCSV('biodiversity.csv', biodiversity.species)}>Download CSV</button></div>
      </div>

      <div className="card">
        <h3>{t('Green Cover & NDVI','பசுமை மற்றும் NDVI')}</h3>
        <div className="small">Example green polygons shown on map. For NDVI, publish a tile layer (see README) and embed as iframe or as tileLayer.</div>
        <div style={{height:300}} className="map-area">
          <MapContainer center={[12.515,78.539]} zoom={12} style={{height:'100%'}}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <GeoJSON data={green} />
          </MapContainer>
        </div>
        <div style={{marginTop:8}}>
          <button className="btn" onClick={()=>downloadCSV('green_cover.geojson', [ {id:'G1',name:'Town Park'} ])}>Download sample</button>
        </div>
      </div>

      <SubmissionForm />
      <AdminPanel />
    </div>
  </div>);
}
