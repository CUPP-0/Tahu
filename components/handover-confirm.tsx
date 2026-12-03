"use client";
import { FormEvent,useState } from "react";
export function HandoverConfirm({claimId}:{claimId:number}){
 const [code,setCode]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const r=await fetch("/api/handovers",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claim_id:claimId,verification_code:code})});const d=await r.json();setMessage(d.message??"Selesai.");if(r.ok)setCode("");}catch{setMessage("Tidak dapat terhubung ke server.");}finally{setBusy(false);}}
 return <form onSubmit={submit} className="mt-3 flex flex-wrap gap-2"><input aria-label="Kode serah terima" required pattern="[0-9]{6}" maxLength={6} value={code} onChange={e=>setCode(e.target.value)} placeholder="6 digit kode" className="min-w-0 flex-1 rounded-lg border border-ink/15 px-3 py-2 text-sm"/><button disabled={busy} className="rounded-lg bg-forest px-4 py-2 text-sm font-bold text-white">{busy?"Memeriksa...":"Konfirmasi serah terima"}</button>{message&&<p role="status" className="w-full text-xs text-forest">{message}</p>}</form>;
}
