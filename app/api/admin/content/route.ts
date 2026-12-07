import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getProducts, getRealizations, saveProducts, saveRealizations, type Product, type Realization } from "@/lib/data";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const [products, realizations] = await Promise.all([getProducts(), getRealizations()]);
  return NextResponse.json({ products, realizations });
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const body = await request.json();
  if (Array.isArray(body.products)) {
    await saveProducts(body.products as Product[]);
  }
  if (Array.isArray(body.realizations)) {
    await saveRealizations(body.realizations as Realization[]);
  }
  return NextResponse.json({ ok: true });
}
