import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShopContext } from "../context/contextProvider";
import api from "../api";

const fields = [["firstName","First name"],["lastName","Last name"],["email","Email"],["street","Street address"],["city","City"],["state","State"],["zipCode","PIN code"],["country","Country"],["phoneNumber","Phone number"]];
export default function PlaceOrder() {
  const { totalCost, productData, setCartItem } = useContext(ShopContext);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) { navigate("/login"); return; }
    setBusy(true); setError("");
    try {
      await api.post("/placeorder", { userDetails: form }, { headers: { Authorization: "Bearer " + token } });
      setCartItem({}); navigate("/orders");
    } catch (e) { setError(e.response?.data?.message || "Could not place order."); }
    finally { setBusy(false); }
  }
  return <main className="max-w-5xl mx-auto px-4 pt-24 pb-16">
    <h1 className="text-3xl font-semibold mb-6">Checkout</h1>
    {!productData.length ? <p>Your cart is empty. <Link to="/collection" className="underline">Browse collection</Link></p> :
    <form onSubmit={submit} className="grid md:grid-cols-[1.5fr_1fr] gap-6">
      <section className="bg-white border border-stone-200 rounded-xl p-5 space-y-4">
        <h2 className="text-xl font-semibold">Delivery details</h2>
        <div className="grid sm:grid-cols-2 gap-3">{fields.map(([key, label]) =>
          <label key={key} className="text-sm text-stone-700">{label}
            <input required type={key === "email" ? "email" : key === "phoneNumber" ? "tel" : "text"} className="input-field w-full mt-1" value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })} />
          </label>)}</div>
      </section>
      <section className="bg-white border border-stone-200 rounded-xl p-5 space-y-4 self-start">
        <h2 className="text-xl font-semibold">Order summary</h2>
        <p>Subtotal <span className="float-right">₹ {totalCost.toLocaleString("en-IN")}</span></p>
        <p>Delivery <span className="float-right">₹ 10</span></p>
        <p className="border-t pt-3 font-semibold">Total <span className="float-right">₹ {(totalCost + 10).toLocaleString("en-IN")}</span></p>
        <p className="text-sm text-stone-600">Payment method · Cash on delivery</p>
        {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
        <button disabled={busy} className="w-full rounded-lg bg-stone-900 text-white py-3">{busy ? "Placing order…" : "Place order"}</button>
      </section>
    </form>}
  </main>;
}
