"use client";

import { useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-brand-grey-dark">{t.form.name}</span>
          <input
            required
            name="nom"
            className="rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-brand-blue"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-brand-grey-dark">{t.form.phone}</span>
          <input
            required
            name="telephone"
            type="tel"
            className="rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-brand-blue"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-brand-grey-dark">{t.form.email}</span>
          <input
            required
            name="email"
            type="email"
            className="rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-brand-blue"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-brand-grey-dark">{t.form.city}</span>
          <input
            required
            name="ville"
            className="rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-brand-blue"
          />
        </label>
      </div>
      <label className="grid gap-1 text-sm">
        <span className="font-medium text-brand-grey-dark">{t.form.product}</span>
        <select
          name="produit"
          className="rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-brand-blue"
        >
          {t.form.products.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        <span className="font-medium text-brand-grey-dark">{t.form.message}</span>
        <textarea
          name="message"
          rows={compact ? 3 : 5}
          className="rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-brand-blue"
        />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? t.form.sending : t.form.send}
      </button>
      {status === "ok" && <p className="text-sm text-brand-blue">{t.form.success}</p>}
      {status === "error" && <p className="text-sm text-red-600">{t.form.error}</p>}
    </form>
  );
}
