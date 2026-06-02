'use client';
import { useState } from 'react';
export default function Track(){const [id,setId]=useState(''),[msg,setMsg]=useState('');return <main className="page"><div className="policy-card"><small>TRACK ORDER</small><h1>Check Your Order Status</h1><input placeholder="Enter Order ID" value={id} onChange={e=>setId(e.target.value)}/><button className="btn primary" onClick={()=>setMsg(id?'Your order is pending confirmation. WhatsApp support for latest update.':'Enter order id')}>Track Order</button>{msg&&<p className="notice">{msg}</p>}</div></main>}
