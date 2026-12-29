import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
function Icon({ type }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></>,
    bag: <><path d="M4 8h16l-1 13H5z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    user: <><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
    close: <path d="m5 5 14 14M19 5 5 19"/>
  };
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}
import { ShopContext } from "../context/contextProvider";

export default function Navbar() {
  const { cartQuantity, user, searchQuery, setSearchQuery } = useContext(ShopContext);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const navigate = useNavigate();
  const links = [["/", "Home"], ["/collection", "Collections"], ["/about", "About"], ["/contact", "Contact"]];
  return <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200">
    <div className="max-w-[1600px] mx-auto h-16 px-4 md:px-12 flex items-center justify-between gap-4">
      <Link to="/" className="text-3xl font-bold tracking-[-.07em] text-stone-900">Neu.</Link>
      <nav className="hidden md:flex gap-7 text-sm font-medium text-stone-600">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "text-stone-950 underline underline-offset-8" : "hover:text-stone-950"}>{label}</NavLink>)}
      </nav>
      <div className="flex items-center gap-4 text-xl text-stone-800">
        <button aria-label="Toggle search" onClick={() => { setSearch(!search); if (search) setSearchQuery(""); }}><Icon type="search" /></button>
        <Link aria-label="Account" to={user ? "/user-space" : "/login"}><Icon type="user" /></Link>
        <Link aria-label="Shopping cart" to="/cart" className="relative"><Icon type="bag" />
          {cartQuantity > 0 && <span className="absolute -top-2 -right-2 text-[10px] bg-stone-900 text-white rounded-full w-4 h-4 flex items-center justify-center">{cartQuantity}</span>}
        </Link>
        <button aria-label="Toggle menu" className="md:hidden" onClick={() => setMenu(!menu)}>{menu ? <Icon type="close" /> : <Icon type="menu" />}</button>
      </div>
    </div>
    {search && <form className="px-4 md:px-12 pb-3" onSubmit={e => { e.preventDefault(); navigate("/collection"); setSearch(false); }}>
      <input autoFocus className="w-full border border-stone-300 rounded-lg px-4 py-2" placeholder="Search the collection" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
    </form>}
    {menu && <nav className="md:hidden flex flex-col px-4 pb-4 gap-3">
      {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setMenu(false)}>{label}</NavLink>)}
    </nav>}
  </header>;
}
