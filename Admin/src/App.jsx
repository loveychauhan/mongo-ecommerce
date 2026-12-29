import { useEffect, useState } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import api from "./api";
import Home from "./pages/Home";
import Login from "./pages/Login";
import OrderItem from "./pages/OrderItem";
import "./App.css";

export default function App() {
  const [token, setToken] = useState(sessionStorage.getItem("adminToken") || "");
  const [verified, setVerified] = useState(false);
  const [checking, setChecking] = useState(!!token);
  useEffect(() => {
    if (!token) { setVerified(false); setChecking(false); return; }
    let active = true;
    setChecking(true);
    api.post("/admin-session", {}, { headers: { Authorization: "Bearer " + token } })
      .then(() => { if (active) setVerified(true); })
      .catch(() => { if (active) { sessionStorage.removeItem("adminToken"); setToken(""); setVerified(false); } })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [token]);
  function logout() { sessionStorage.removeItem("adminToken"); setToken(""); setVerified(false); }
  if (checking) return <p className="p-8">Checking admin session…</p>;
  if (!verified) return <Login onLogin={value => { sessionStorage.setItem("adminToken", value); setToken(value); }} />;
  return <div className="min-h-screen bg-stone-50 text-stone-900">
    <header className="bg-white border-b border-stone-200 px-5 md:px-10 py-4 flex items-center justify-between gap-4">
      <div><p className="text-xs uppercase tracking-[.2em] text-stone-500">Neu commerce</p><h1 className="text-xl font-semibold">Admin workspace</h1></div>
      <div className="flex gap-4 items-center">
        {import.meta.env.VITE_STORE_URL && <a href={import.meta.env.VITE_STORE_URL} className="text-sm underline">View store</a>}
        <button onClick={logout} className="border border-stone-300 rounded-lg px-4 py-2 text-sm">Sign out</button>
      </div>
    </header>
    <div className="max-w-6xl mx-auto p-5 md:p-10 flex flex-col md:flex-row gap-8">
      <nav className="flex md:flex-col gap-2 md:w-48 shrink-0">
        {[["/", "Add product"], ["/orders", "Orders"]].map(([path, label]) =>
          <NavLink key={path} to={path} end className={({ isActive }) =>
            "px-4 py-3 rounded-lg text-sm font-medium " + (isActive ? "bg-stone-900 text-white" : "bg-white border border-stone-200")}>{label}</NavLink>)}
      </nav>
      <main className="flex-1 min-w-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<OrderItem />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  </div>;
}
