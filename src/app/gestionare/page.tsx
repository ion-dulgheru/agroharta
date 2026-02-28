"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Eye, EyeOff, Trash2, Plus, Search } from "lucide-react";

// ✅ Tipul exact din Prisma DB
interface Product {
  id: number;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  quantity: number;
  location: string;
  image: string;
  description?: string;
  lat: number;
  lng: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
  status?: string; // dacă nu ai în DB, îl tratăm ca "Activ" default
}

type FilterType = "Toate" | "Activ" | "Inactiv" | "Vândut";

// Culori per categorie
const categoryColors: Record<string, { bg: string; text: string }> = {
  Fructe: { bg: "#d1fae5", text: "#065f46" },
  Legume: { bg: "#fee2e2", text: "#991b1b" },
  Lactate: { bg: "#ede9fe", text: "#5b21b6" },
  "Miere & Produse": { bg: "#fef3c7", text: "#92400e" },
  Panificație: { bg: "#fef9c3", text: "#854d0e" },
  Carne: { bg: "#fce7f3", text: "#9d174d" },
};

const defaultColor = { bg: "#f3f4f6", text: "#374151" };

const statusConfig: Record<string, { color: string; dot: string }> = {
  Activ: { color: "text-green-600", dot: "bg-green-500" },
  Inactiv: { color: "text-orange-500", dot: "bg-orange-400" },
  Vândut: { color: "text-gray-500", dot: "bg-gray-400" },
};

const ITEMS_PER_PAGE = 5;

// Formatează data din ISO la "12 Oct 2023"
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ro-RO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Gestionare() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("Toate");
  const [page, setPage] = useState(1);

  // ✅ Fetch date reale din API
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Eroare la încărcare");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError("Nu s-au putut încărca produsele.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // ✅ Filtrare și căutare
  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const status = p.status ?? "Activ";
    const matchFilter = filter === "Toate" || status === filter;
    return matchSearch && matchFilter;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const counts = {
    Toate: products.length,
    Activ: products.filter((p) => (p.status ?? "Activ") === "Activ").length,
    Inactiv: products.filter((p) => p.status === "Inactiv").length,
    Vândut: products.filter((p) => p.status === "Vândut").length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm">Se încarcă produsele...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-400">
          <p className="text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 px-4 py-2 bg-green-500 text-white rounded-lg text-sm"
          >
            Încearcă din nou
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-5xl mx-auto px-6 pt-6 pb-4 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Anunțurile Mele</h1>
          <p className="text-gray-500 mt-1 text-sm">Gestionează toate produsele tale listate pe platformă.</p>
        </div>
        <Link
          href="/form-sell"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm"
        >
          <Plus size={16} />
          Adaugă un produs nou
        </Link>
      </div>

      {/* Card */}
      <div className="max-w-5xl mx-auto px-6 pb-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          {/* Search + Filters */}
          <div className="p-5 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between border-b border-gray-100">
            <div className="relative w-full sm:w-80">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Caută după nume produs sau categorie..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-50"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {(["Toate", "Activ", "Inactiv", "Vândut"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => { setFilter(f); setPage(1); }}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filter === f
                      ? "bg-green-500 text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {f} ({counts[f]})
                </button>
              ))}
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-100">
            <span>Produs</span>
            <span>Categorie</span>
            <span>Preț</span>
            <span>Stare</span>
            <span>Dată Postare</span>
            <span>Acțiuni</span>
          </div>

          {/* Rows */}
          {paginated.length === 0 ? (
            <div className="py-16 text-center text-gray-400 text-sm">
              Niciun produs găsit.
            </div>
          ) : (
            paginated.map((product, i) => {
              const catColor = categoryColors[product.category] ?? defaultColor;
              const status = product.status ?? "Activ";
              const st = statusConfig[status] ?? statusConfig["Activ"];

              return (
                <div
                  key={product.id}
                  className={`grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] px-5 py-4 items-center text-sm ${
                    i !== paginated.length - 1 ? "border-b border-gray-50" : ""
                  } hover:bg-gray-50 transition-colors`}
                >
                  {/* Produs */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{product.name}</p>
                      <p className="text-gray-400 text-xs">ID: #{product.id}</p>
                    </div>
                  </div>

                  {/* Categorie */}
                  <div>
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: catColor.bg, color: catColor.text }}
                    >
                      {product.category}
                    </span>
                  </div>

                  {/* Preț */}
                  <div>
                    <span className="font-bold text-gray-900">{product.price.toFixed(2)} Lei</span>
                    <span className="text-gray-400"> / kg</span>
                  </div>

                  {/* Stare */}
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                    <span className={`font-medium ${st.color}`}>{status}</span>
                  </div>

                  {/* Dată */}
                  <div className="text-gray-500">{formatDate(product.createdAt)}</div>

                  {/* Acțiuni */}
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors">
                      <Pencil size={15} />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors">
                      {status === "Inactiv" ? <Eye size={15} /> : <EyeOff size={15} />}
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
            <span>
              Afișare {filtered.length === 0 ? 0 : Math.min((page - 1) * ITEMS_PER_PAGE + 1, filtered.length)} -{" "}
              {Math.min(page * ITEMS_PER_PAGE, filtered.length)} din {filtered.length} rezultate
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 rounded-lg text-sm hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Înapoi
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                    page === p ? "bg-green-500 text-white" : "hover:bg-gray-100 text-gray-600"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages || totalPages === 0}
                className="px-3 py-1.5 rounded-lg text-sm hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Înainte
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}