import { NextResponse } from "next/server";

export interface ActiveProduct {
  id: number;
  t_products_nama: string;
  t_products_desc: string;
  t_products_feature: string;
  t_products_image: string;
  t_products_price: string;
  t_products_jenis: string;
  t_products_status: string;
  t_products_created: string;
}

interface ActiveProductResponse {
  status: string;
  data: ActiveProduct[];
}

export async function GET() {
  try {
    const res = await fetch(`${process.env.API_URL}/web/products/active_prod`, {
      cache: "no-store", // selalu fresh
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const json: ActiveProductResponse = await res.json();

    if (!json.data) {
      return NextResponse.json({ error: "No banner found" }, { status: 404 });
    }

    return NextResponse.json(json.data);
  } catch (error) {
    console.error("Fetch banner error:", error);
    return NextResponse.json(
      { error: "Failed to fetch banners" },
      { status: 500 }
    );
  }
}
