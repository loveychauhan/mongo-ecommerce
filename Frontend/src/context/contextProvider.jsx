import { createContext, useEffect, useMemo, useState } from "react";
import api from "../api";

export const ShopContext = createContext(null);

function readUser() {
  try { return JSON.parse(localStorage.getItem("sessionUser")) || null; } catch { return null; }
}

export default function ShopContextProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cartItem, setCartItem] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [user, setUser] = useState(readUser);
  const [searchbtnClick, setSearchbtnClick] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api.get("/products").then(({ data }) => {
      if (active) setProducts(data.productData || []);
    }).catch(() => { if (active) setError("Could not load the catalog. Please refresh to try again."); })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setUser(readUser());
    if (!isAuthenticated || !token) { setCartItem({}); return; }
    let active = true;
    api.post("/getCartItem", {}, { headers: { Authorization: "Bearer " + token } })
      .then(({ data }) => { if (active) setCartItem(data.cartData || {}); })
      .catch(({ response }) => {
        if (active && response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("sessionUser");
          setIsAuthenticated(false);
        }
      });
    return () => { active = false; };
  }, [isAuthenticated]);

  async function cartRequest(path, body) {
    const token = localStorage.getItem("token");
    if (!token) { alert("Please sign in first."); return; }
    try {
      const { data } = await api.post(path, body, { headers: { Authorization: "Bearer " + token } });
      if (data.success) setCartItem(data.cartData || {});
    } catch (error) {
      alert(error.response?.data?.message || "Could not update your cart.");
    }
  }
  async function addToCart(id, size) {
    if (!size) { alert("Select a size first."); return; }
    await cartRequest("/cartItem", { id, size });
  }
  async function updateQuantity(event, id, size, quantity) {
    const action = event.currentTarget?.dataset.action || event.target?.dataset.action;
    const next = quantity === 0 ? 0 : action === "increase" ? quantity + 1 : quantity - 1;
    await cartRequest("/updateCartItem", { id, size, quantity: next });
  }

  const collectionProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q ? products.filter(p => [p.name, p.category, p.subCategory].some(v => v?.toLowerCase().includes(q))) : products;
  }, [products, searchQuery]);

  const productData = [];
  let totalCost = 0;
  let cartQuantity = 0;
  for (const [id, sizes] of Object.entries(cartItem)) {
    const product = products.find(p => p._id === id);
    if (!product) continue;
    for (const [size, quantity] of Object.entries(sizes)) {
      if (quantity > 0) {
        productData.push({ ...product, size, quantity });
        totalCost += Number(product.price) * quantity;
        cartQuantity += quantity;
      }
    }
  }
  return <ShopContext.Provider value={{ addToCart, updateQuantity, productData, cartQuantity,
    totalCost, setSearchbtnClick, searchbtnClick, setSearchQuery, searchQuery, collectionProducts,
    isLoading, error, isAuthenticated, setIsAuthenticated, user, setCartItem, cartItem }}>
    {children}
  </ShopContext.Provider>;
}
