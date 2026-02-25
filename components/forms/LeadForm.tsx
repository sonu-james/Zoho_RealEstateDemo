"use client";

import { useState } from "react";

export default function LeadForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const submit = async () => {
    await fetch("/api/zoho/create-lead", {
      method: "POST",
      body: JSON.stringify(form),
    });
  };

  return (
    <div className="space-y-3">
      <input placeholder="Name" onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form,email:e.target.value})}/>
      <input placeholder="Phone" onChange={e => setForm({...form,phone:e.target.value})}/>
      <button onClick={submit}>Submit</button>
    </div>
  );
}