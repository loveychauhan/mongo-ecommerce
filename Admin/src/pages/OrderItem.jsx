import { useEffect, useState } from "react";
import api from "../api";

export default function OrderItem() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    api.post("/show-order", {}, { headers: { Authorization: "Bearer " + sessionStorage.getItem("adminToken") } })
      .then(({ data }) => { if (active) setOrders(data.data || []); })
      .catch(() => { if (active) setError("Unable to load orders."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return <section className="space-y-4">
    <h2 className="text-2xl font-semibold">Orders</h2>
    {loading && <p>Loading orders…</p>}
    {error && <p role="alert">{error}</p>}
    {!loading && !error && !orders.length && <p className="text-stone-500">No orders yet.</p>}
    {orders.map(order => <article key={order._id} className="bg-white border border-stone-200 rounded-xl p-5 space-y-3">
      <div className="flex flex-wrap justify-between gap-2"><h3 className="font-semibold">Order {String(order._id).slice(-8)}</h3>
        <span className="text-sm text-stone-600">₹ {order.amount}</span></div>
      <p className="text-sm text-stone-600">{new Date(order.date).toLocaleDateString("en-IN")} · Cash on delivery</p>
      <p className="text-sm">{order.formData?.firstName} {order.formData?.lastName} · {order.formData?.email}</p>
      {(Array.isArray(order.cartData) ? order.cartData : []).map((item, i) =>
        <div key={i} className="flex items-center gap-3 border-t pt-3">
          <img src={item.image?.[0]} alt="" className="w-14 h-14 object-cover rounded-lg" />
          <p className="text-sm">{item.name} · {item.size} · Qty {item.quantity}</p>
        </div>)}
    </article>)}
  </section>;
}
