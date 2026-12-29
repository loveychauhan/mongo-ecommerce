import { useEffect, useState } from "react";
import api from "../api";

const initial = { name: "", description: "", category: "", subCategory: "", price: "", sizes: [], bestseller: false };
export default function Home() {
  const [form, setForm] = useState(initial);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [fileKey, setFileKey] = useState(0);
  useEffect(() => {
    const urls = files.map(file => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach(url => URL.revokeObjectURL(url));
  }, [files]);
  function field(key, value) { setForm(prev => ({ ...prev, [key]: value })); }
  async function submit(e) {
    e.preventDefault(); setNotice("");
    if (!files.length || !form.sizes.length) { setNotice("Add at least one image and one size."); return; }
    const body = new FormData();
    for (const key of ["name", "description", "category", "subCategory", "price", "bestseller"]) body.append(key, form[key]);
    body.append("sizes", JSON.stringify(form.sizes));
    files.forEach(file => body.append("image", file));
    setBusy(true);
    try {
      await api.post("/sendData", body, { headers: { Authorization: "Bearer " + sessionStorage.getItem("adminToken") } });
      setForm(initial); setFiles([]); setFileKey(k => k + 1);
      setNotice("Product published to the storefront.");
    } catch (err) { setNotice(err.response?.data?.message || "Upload failed. Check the API and try again."); }
    finally { setBusy(false); }
  }
  return <section className="space-y-5">
    <div><p className="text-xs uppercase tracking-[.2em] text-stone-500">Catalog</p><h2 className="text-3xl font-semibold">Add a product</h2></div>
    <form onSubmit={submit} className="bg-white border border-stone-200 rounded-xl p-5 md:p-8 space-y-5">
      <label className="block text-sm font-medium">Product images
        <input key={fileKey} type="file" multiple accept="image/jpeg,image/png,image/webp" className="block mt-2 text-sm"
          onChange={e => {
            const selected = Array.from(e.target.files || []);
            if (selected.length > 4 || selected.some(f => f.size > 5 * 1024 * 1024)) {
              setNotice("Choose up to four images, each under 5 MB."); e.target.value = ""; setFiles([]); return;
            }
            setNotice(""); setFiles(selected);
          }} />
      </label>
      <div className="flex gap-3 flex-wrap">{previews.map((url, i) => <img key={url} src={url} alt={"Preview " + (i + 1)} className="w-20 h-24 object-cover rounded-lg" />)}</div>
      {["name", "description"].map(key => <label key={key} className="block text-sm font-medium capitalize">{key}
        {key === "description" ? <textarea required className="block w-full mt-1 border rounded-lg p-3" rows={3} value={form[key]} onChange={e => field(key, e.target.value)} /> :
          <input required className="block w-full mt-1 border rounded-lg p-3" value={form[key]} onChange={e => field(key, e.target.value)} />}
      </label>)}
      <div className="grid sm:grid-cols-2 gap-4">
        {[["category", ["Men","Women","Kids"]],["subCategory", ["Topwear","Bottomwear","WinterWear"]]].map(([key, options]) =>
          <label key={key} className="text-sm font-medium">{key === "category" ? "Category" : "Subcategory"}
            <select required value={form[key]} onChange={e => field(key, e.target.value)} className="block w-full mt-1 border rounded-lg p-3">
              <option value="">Select</option>{options.map(o => <option key={o}>{o}</option>)}
            </select>
          </label>)}
        <label className="text-sm font-medium">Price (₹)<input required type="number" min="1" step="0.01" className="block w-full mt-1 border rounded-lg p-3" value={form.price} onChange={e => field("price", e.target.value)} /></label>
      </div>
      <fieldset><legend className="text-sm font-medium mb-2">Available sizes</legend>
        <div className="flex gap-2 flex-wrap">{["S","M","L","XL","XXL"].map(size =>
          <button type="button" key={size} aria-pressed={form.sizes.includes(size)}
            className={"border rounded-lg px-4 py-2 " + (form.sizes.includes(size) ? "bg-stone-900 text-white" : "bg-white")}
            onClick={() => field("sizes", form.sizes.includes(size) ? form.sizes.filter(s => s !== size) : [...form.sizes, size])}>{size}</button>)}</div>
      </fieldset>
      <label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={form.bestseller} onChange={e => field("bestseller", e.target.checked)} /> Mark as bestseller</label>
      {notice && <p role="status" className="text-sm text-stone-700">{notice}</p>}
      <button disabled={busy} className="bg-stone-900 text-white rounded-lg px-6 py-3">{busy ? "Publishing…" : "Publish product"}</button>
    </form>
  </section>;
}
