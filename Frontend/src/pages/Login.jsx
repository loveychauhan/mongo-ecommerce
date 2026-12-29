import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/contextProvider";
import api from "../api";

export default function Login() {
  const [signIn, setSignIn] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { setIsAuthenticated } = useContext(ShopContext);
  const navigate = useNavigate();
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      const { data } = await api.post(signIn ? "/login" : "/signUp", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("sessionUser", JSON.stringify(data.user));
      setIsAuthenticated(true);
      navigate("/");
    } catch (e) { setError(e.response?.data?.message || "Unable to sign in. Please try again."); }
    finally { setBusy(false); }
  }
  return <main className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12 bg-[#f8f7f4]">
    <form onSubmit={submit} className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-stone-200 p-8 space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-stone-500">Neu account</p>
      <h1 className="text-3xl font-semibold text-stone-900">{signIn ? "Welcome back" : "Create an account"}</h1>
      {!signIn && <input className="input-field w-full" placeholder="Full name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />}
      <input className="input-field w-full" type="email" placeholder="Email address" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <input className="input-field w-full" type="password" placeholder="Password" required minLength={8} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
      <button disabled={busy} className="w-full bg-stone-900 text-white rounded-lg py-3">{busy ? "Please wait…" : signIn ? "Sign in" : "Create account"}</button>
      <button type="button" className="text-sm text-stone-600 underline" onClick={() => { setSignIn(!signIn); setError(""); }}>
        {signIn ? "Create an account" : "Already have an account? Sign in"}
      </button>
    </form>
  </main>;
}
