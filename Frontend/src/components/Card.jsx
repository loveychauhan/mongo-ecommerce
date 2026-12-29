import { Link } from "react-router-dom";

export default function Card({ products }) {
  return products?.map(product => <article key={product._id} className="group min-w-0 bg-white rounded-xl overflow-hidden border border-stone-200 transition-shadow hover:shadow-lg">
    <Link to={`/product/${product._id}`} className="block">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        {product.image?.[0] && <img loading="lazy" src={product.image[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />}
        {product.bestseller && <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-stone-800">Bestseller</span>}
      </div>
      <div className="p-3 sm:p-4">
        <p className="text-xs uppercase tracking-wider text-stone-500">{product.category} · {product.subCategory}</p>
        <h3 className="mt-1 font-semibold text-stone-900 line-clamp-2">{product.name}</h3>
        <p className="mt-2 text-sm font-medium text-[#99503e]">₹ {Number(product.price).toLocaleString("en-IN")}</p>
      </div>
    </Link>
  </article>);
}
