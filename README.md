# Fenêtres & Portes

Site vitrine Next.js (blanc, bleu, gris) : produits, réalisations, devis, FAQ, carte Google et administration.

## Lancer le site

```bash
cd C:\Users\zayda\Projects\fenetres-portes
copy .env.example .env.local
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Administration : [http://localhost:3000/admin](http://localhost:3000/admin)  
Mot de passe par défaut : `changez-moi` (à modifier dans `.env.local`).

## Personnaliser

- Logo : `public/logo.svg`
- Couleurs : `tailwind.config.ts` (`brand.blue`, `brand.grey`)
- Téléphone, WhatsApp, adresse : `lib/site.ts` et `.env.local`
- Produits / réalisations : JSON dans `data/` ou l’interface `/admin`

Les demandes de devis sont enregistrées dans `data/leads.jsonl`.
