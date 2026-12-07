"use client";

import { useEffect, useState } from "react";
import type { Product, Realization } from "@/lib/data";

export function AdminPanel() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [realizations, setRealizations] = useState<Realization[]>([]);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<"produits" | "realisations">("produits");

  async function load() {
    const res = await fetch("/api/admin/content");
    if (res.ok) {
      const data = await res.json();
      setProducts(data.products);
      setRealizations(data.realizations);
      setAuthed(true);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setError("Mot de passe incorrect");
      return;
    }
    await load();
  }

  async function save() {
    setSaving(true);
    await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ products, realizations }),
    });
    setSaving(false);
  }

  if (!authed) {
    return (
      <div className="container-site flex min-h-[60vh] items-center justify-center py-16">
        <form onSubmit={login} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-card">
          <h1 className="text-xl font-semibold text-brand-blue">Administration</h1>
          <p className="mt-2 text-sm text-brand-grey">Mot de passe défini dans ADMIN_PASSWORD (défaut : changez-moi).</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-6 w-full rounded-xl border border-gray-200 px-3 py-2.5"
            placeholder="Mot de passe"
          />
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn-primary mt-4 w-full">
            Connexion
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container-site py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="section-title">Interface d’administration</h1>
        <div className="flex gap-2">
          <button type="button" onClick={save} className="btn-primary" disabled={saving}>
            {saving ? "Enregistrement…" : "Enregistrer"}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={async () => {
              await fetch("/api/admin/login", { method: "DELETE" });
              setAuthed(false);
            }}
          >
            Déconnexion
          </button>
        </div>
      </div>
      <div className="mt-8 flex gap-2">
        <button
          type="button"
          className={tab === "produits" ? "btn-primary py-2" : "btn-secondary py-2"}
          onClick={() => setTab("produits")}
        >
          Produits
        </button>
        <button
          type="button"
          className={tab === "realisations" ? "btn-primary py-2" : "btn-secondary py-2"}
          onClick={() => setTab("realisations")}
        >
          Réalisations
        </button>
      </div>

      {tab === "produits" && (
        <div className="mt-8 space-y-6">
          {products.map((p, i) => (
            <article key={p.slug + i} className="rounded-2xl border border-gray-100 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Slug" value={p.slug} onChange={(v) => updateProduct(i, { slug: v })} />
                <Field label="Titre" value={p.title} onChange={(v) => updateProduct(i, { title: v })} />
                <Field label="Catégorie" value={p.category} onChange={(v) => updateProduct(i, { category: v })} />
                <Field label="Image (URL)" value={p.image} onChange={(v) => updateProduct(i, { image: v })} />
              </div>
              <label className="mt-3 grid gap-1 text-sm">
                <span className="font-medium">Description courte</span>
                <textarea
                  className="rounded-xl border border-gray-200 px-3 py-2"
                  value={p.shortDescription}
                  onChange={(e) => updateProduct(i, { shortDescription: e.target.value })}
                />
              </label>
              <label className="mt-3 grid gap-1 text-sm">
                <span className="font-medium">Description</span>
                <textarea
                  rows={4}
                  className="rounded-xl border border-gray-200 px-3 py-2"
                  value={p.description}
                  onChange={(e) => updateProduct(i, { description: e.target.value })}
                />
              </label>
              <label className="mt-3 grid gap-1 text-sm">
                <span className="font-medium">Galerie (une URL par ligne)</span>
                <textarea
                  rows={3}
                  className="rounded-xl border border-gray-200 px-3 py-2"
                  value={p.gallery.join("\n")}
                  onChange={(e) =>
                    updateProduct(i, { gallery: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })
                  }
                />
              </label>
              <button type="button" className="mt-3 text-sm text-red-600" onClick={() => setProducts(products.filter((_, j) => j !== i))}>
                Supprimer ce produit
              </button>
            </article>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              setProducts([
                ...products,
                {
                  slug: `nouveau-${Date.now()}`,
                  title: "Nouveau produit",
                  category: "Autre",
                  shortDescription: "",
                  description: "",
                  image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
                  gallery: [],
                  advantages: [
                    { title: "Isolation thermique", text: "" },
                    { title: "Isolation phonique", text: "" },
                    { title: "Sécurité", text: "" },
                  ],
                  models: [{ title: "Modèle", text: "" }],
                  colors: ["Blanc"],
                },
              ])
            }
          >
            Ajouter un produit
          </button>
        </div>
      )}

      {tab === "realisations" && (
        <div className="mt-8 space-y-6">
          {realizations.map((r, i) => (
            <article key={r.id} className="rounded-2xl border border-gray-100 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Titre" value={r.title} onChange={(v) => updateReal(i, { title: v })} />
                <label className="grid gap-1 text-sm">
                  <span className="font-medium">Catégorie</span>
                  <select
                    className="rounded-xl border border-gray-200 px-3 py-2"
                    value={r.category}
                    onChange={(e) => updateReal(i, { category: e.target.value as Realization["category"] })}
                  >
                    <option value="maison">Maison</option>
                    <option value="villa">Villa</option>
                    <option value="appartement">Appartement</option>
                    <option value="commerce">Commerce</option>
                    <option value="avant-apres">Avant / Après</option>
                  </select>
                </label>
                <Field label="Image" value={r.image} onChange={(v) => updateReal(i, { image: v })} />
                <Field
                  label="Image avant (optionnel)"
                  value={r.beforeImage || ""}
                  onChange={(v) => updateReal(i, { beforeImage: v || undefined })}
                />
              </div>
              <button type="button" className="mt-3 text-sm text-red-600" onClick={() => setRealizations(realizations.filter((_, j) => j !== i))}>
                Supprimer
              </button>
            </article>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              setRealizations([
                ...realizations,
                {
                  id: `r-${Date.now()}`,
                  title: "Nouvelle réalisation",
                  category: "maison",
                  image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
                },
              ])
            }
          >
            Ajouter une réalisation
          </button>
        </div>
      )}
    </div>
  );

  function updateProduct(i: number, patch: Partial<Product>) {
    setProducts(products.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  }
  function updateReal(i: number, patch: Partial<Realization>) {
    setRealizations(realizations.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  }
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">{label}</span>
      <input className="rounded-xl border border-gray-200 px-3 py-2" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
