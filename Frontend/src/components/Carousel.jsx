import { Link } from "react-router-dom";
import clothes from "../assets/clothes/clothes";

export default function Carousel() {
  return <section className="pt-16 bg-[#f4f1eb]">
    <div className="max-w-[1600px] mx-auto grid md:grid-cols-2 min-h-[420px] md:min-h-[520px]">
      <div className="flex flex-col justify-center items-start px-6 py-12 md:px-16 lg:px-24">
        <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#99503e]">Neu / The collection</p>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-[-.055em] font-semibold text-stone-900 mt-5 max-w-xl">Everyday style, thoughtfully curated.</h1>
        <p className="text-stone-600 mt-5 max-w-md leading-7">Explore clothing for men, women and kids in the latest Neu collection.</p>
        <Link to="/collection" onClick={() => window.scrollTo(0, 0)} className="mt-7 bg-stone-900 text-white rounded-lg px-6 py-3 font-medium">Shop collection <span aria-hidden="true">→</span></Link>
      </div>
      <div className="min-h-[250px] md:min-h-[520px] overflow-hidden">
        <img src={clothes[1]} alt="Neu fashion collection" className="w-full h-full max-h-[580px] object-cover" />
      </div>
    </div>
  </section>;
}
