import { useState } from "react";
import api from "../api";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const { data } = await api.post("/login", { email, password });
      if (data.user?.role !== "admin") { setError("Admin access required."); return; }
      onLogin(data.token);
    } catch (e) { setError(e.response?.data?.message || "Unable to sign in."); }
    finally { setBusy(false); }
  }
  return <main className="min-h-screen bg-stone-100 flex items-center justify-center p-5">
    <form onSubmit={submit} className="bg-white rounded-2xl border border-stone-200 shadow-sm p-8 w-full max-w-md space-y-4">
      <p className="text-xs uppercase tracking-[.2em] text-stone-500">Neu commerce</p>
      <h1 className="text-3xl font-semibold">Admin sign in</h1>
      <input className="w-full border rounded-lg px-4 py-3" type="email" placeholder="Admin email" required value={email} onChange={e => setEmail(e.target.value)} />
      <input className="w-full border rounded-lg px-4 py-3" type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} />
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="w-full bg-stone-900 text-white rounded-lg py-3">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  </main>;
}
