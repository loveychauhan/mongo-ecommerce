import "./App.css";
import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Collection from "./pages/Collection";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import PlaceOrder from "./pages/PlaceOrder";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import UserPage from "./pages/UserPage";
import OrderPage from "./pages/OrderPage";

export default function App() {
  return <><Navbar /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/collection" element={<Collection />} />
    <Route path="/product/:productId" element={<Product />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/place-order" element={<PlaceOrder />} />
    <Route path="/login" element={<Login />} />
    <Route path="/user-space" element={<UserPage />} />
    <Route path="/orders" element={<OrderPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></>;
}
