"use client";

import { FaqList } from "@/components/FaqList";
import type { FaqItem } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function FaqPageContent({ items }: { items: FaqItem[] }) {
  const { t } = useI18n();

  return (
    <div className="container-site max-w-3xl py-16">
      <h1 className="section-title">{t.faqPage.title}</h1>
      <p className="section-lead">{t.faqPage.lead}</p>
      <div className="mt-10">
        <FaqList items={items} />
      </div>
    </div>
  );
}
