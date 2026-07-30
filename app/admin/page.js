"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { allDiscs, collections, initialInventory } from "@/lib/catalog";

export default function Admin(){
  const [password,setPassword]=useState(""),[open,setOpen]=useState(false),[inventory,setInventory]=useState(initialInventory);
  const [configured,setConfigured]=useState(false),[filter,setFilter]=useState("all"),[message,setMessage]=useState(""),[saving,setSaving]=useState(false);
  useEffect(()=>{fetch(withBasePath("/api/inventory")).then(r=>r.json()).then(x=>{if(x.inventory)setInventory(x.inventory);setConfigured(!!x.configured)})},[]);
  const visible=useMemo(()=>allDiscs.filter(x=>filter==="all"||x.collectionId===filter),[filter]);
  async function save(){
    setSaving(true);setMessage("");
    const r=await fetch(withBasePath("/api/inventory"),{method:"POST",headers:{"Content-Type":"application/json","x-admin-password":password},body:JSON.stringify({inventory})});
    const x=await r.json();setSaving(false);setMessage(r.ok?"Inventory saved. Creator choices are now up to date.":x.error);
    if(r.status===401)setOpen(false);
  }
  if(!open)return <main className="admin-shell"><Link className="brand dark" href="/">POCOCO</Link><form className="login-card" onSubmit={e=>{e.preventDefault();if(password.trim())setOpen(true)}}><span className="eyebrow">Private workspace</span><h1>Inventory admin</h1><p>Enter your admin password to update individual disc availability.</p><label>Admin password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoFocus/></label><button className="primary">Continue</button></form></main>;
  return <main className="admin-shell"><header className="admin-header"><div><Link className="brand dark" href="/">POCOCO</Link><p>Disc inventory</p></div><button className="primary compact" onClick={save} disabled={saving}>{saving?"Saving…":"Save changes"}</button></header>
    {!configured&&<div className="setup-note"><strong>Preview mode:</strong> the inventory screen is ready, but permanent storage still needs to be connected before changes can be published to creators.</div>}
    <div className="admin-tools"><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All collections</option>{collections.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select><span>{Object.values(inventory).filter(Boolean).length} of {allDiscs.length} discs available</span></div>
    <div className="inventory-list">{visible.map(disc=><label key={disc.id} className={`inventory-row ${inventory[disc.id]?"":"sold-out"}`}><img src={disc.image} alt=""/><span><strong>{disc.name}</strong><small>{disc.collection}</small></span><input type="checkbox" checked={!!inventory[disc.id]} onChange={()=>setInventory(x=>({...x,[disc.id]:!x[disc.id]}))}/><b>{inventory[disc.id]?"In stock":"Out of stock"}</b></label>)}</div>
    {message&&<div className="toast">{message}</div>}
  </main>;
}
