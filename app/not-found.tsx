import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site py-24 text-center">
      <h1 className="section-title">Page introuvable</h1>
      <p className="section-lead mx-auto">Cette page n’existe pas ou a été déplacée.</p>
      <Link href="/" className="btn-primary mt-8">
        Retour à l’accueil
      </Link>
    </div>
  );
}
