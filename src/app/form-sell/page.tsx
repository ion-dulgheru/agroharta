"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPicker } from "@/components/map-picker";
import Image from 'next/image'
const CATEGORII: Record<string, string[]> = {
  Legume: ["Roșii", "Cartofi", "Morcovi", "Ceapă", "Varză"],
  Fructe: ["Mere", "Pere", "Prune", "Struguri", "Căpșuni"],
  Lactate: ["Lapte", "Brânză", "Smântână", "Unt"],
  Cereale: ["Grâu", "Porumb", "Orz", "Ovăz"],
  Carne: ["Porc", "Vită", "Pui", "Miel"],
  Altele: ["Miere", "Ouă", "Leguminoase"],
}
export default function Form() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
   const [imagePreview, setImagePreview] = useState("")
const [imageUploading, setImageUploading] = useState(false)

const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0]
  if (!file) return

  setImageUploading(true)
  const data = new FormData()
  data.append("file", file)

  const res = await fetch("/api/upload", {
    method: "POST",
    body: data,
  })
  const { url } = await res.json()
  setForm({ ...form, image: url })
  setImagePreview(url)
  setImageUploading(false)
}
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    location: "",
    category: "",
    subcategory: "",
    image: "",
    lat: "",
    lng: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Ceva nu a mers bine");
      setLoading(false);
      return;
    }

    router.push("/dashboard"); // redirect după succes
  };

  return (
    <div className="bg-[#f3f4f6]"> 
       <main className="w-full lg:w-[50%] mx-auto py-10 px-4 lg:px-8 ">
    <h1 className="text-3xl font-bold mb-2">Adăugare Produs Nou</h1>
      <p className="text-gray-500 mb-8">Completează detaliile pentru a publica anunțul.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Nume */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Nume produs *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="ex: Roșii cherry"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
       <div className="grid grid-cols-2 gap-4">
  <div>
    <label className="block text-sm font-medium mb-1">Categorie *</label>
    <select
      name="category"
      value={form.category}
      onChange={(e) => setForm({ ...form, category: e.target.value, subcategory: "" })}
      required
      className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
    >
      <option value="">Selectează categoria</option>
      {Object.keys(CATEGORII).map((c) => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
  </div>

  <div>
    <label className="block text-sm font-medium mb-1">Sub Categorie *</label>
    <select
      name="subcategory"
      value={form.subcategory}
      onChange={handleChange}
      required
      disabled={!form.category}  // dezactivat până nu e selectată categoria
      className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
    >
      <option value="">Selectează subcategoria</option>
      {(CATEGORII[form.category] || []).map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  </div>
</div>

        {/* Preț și Cantitate */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Preț (MDL) *</label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              required
              placeholder="ex: 15"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cantitate disponibila (kg)</label>
            <input
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={handleChange}
              required
              placeholder="ex: 100"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Categorie */}
          <div>
          <label className="block text-sm font-medium mb-1">Descriere</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Descrie produsul tău..."
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

       
          </div>
       
                   <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-5">

  <label className="block text-sm font-medium mb-1">
    Selectează locația pe hartă *
  </label>
  <MapPicker
    onLocationSelect={(lat, lng, locationName) => {
      setForm({ ...form, lat: String(lat), lng: String(lng), location: locationName })
    }}
  />
  {form.location && (
    <p className="mt-2 text-sm text-green-600">✓ {form.location}</p>
  )}

        <div>
  <label className="block text-sm font-medium mb-1">Fotografii Produs</label>
  <div
    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-green-500 transition"
    onClick={() => document.getElementById("image-upload")?.click()}
    onDragOver={(e) => e.preventDefault()}
    onDrop={async (e) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (!file) return
      setImageUploading(true)
      const data = new FormData()
      data.append("file", file)
      const res = await fetch("/api/upload", { method: "POST", body: data })
      const { url } = await res.json()
      setForm({ ...form, image: url })
      setImagePreview(url)
      setImageUploading(false)
    }}
  >
    {imagePreview ? (
      <Image 
  src={imagePreview} 
  alt="Preview" 
  width={300} 
  height={128} 
  quality={100}
  className="mx-auto h-32 rounded-lg object-cover" 
/>
    ) : (
      <>
        <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-lg border border-gray-200 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-sm">
          <span className="text-green-600 font-medium">Încarcă un fișier</span>
          {" "}sau trage fișierele aici
        </p>
        <p className="mt-1 text-xs text-gray-400">PNG, JPG, GIF până la 10MB</p>
      </>
    )}
    {imageUploading && <p className="mt-2 text-sm text-gray-500">Se încarcă...</p>}
  </div>
  </div>
  <input
    id="image-upload"
    type="file"
    accept="image/*"
    className="hidden"
    onChange={handleImageUpload}
  />
</div>
        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 transition"
        >
          {loading ? "Se publică..." : "Publică Produsul"}
        </button>
      </form>
    </main>
    </div>
  );
}