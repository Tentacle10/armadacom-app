import { NextResponse } from "next/server";

interface ProductImage {
  image: string;
}

export interface Promo {
  id: number;
  name: string;
  price_normal: string; // kalau mau bisa dijadikan number
  price_promo: string; // kalau mau bisa dijadikan number
  discount: string; // kalau mau bisa dijadikan number
  stock: number;
  condition: string;
  notes: string;
  notes_color: string;
  status: string; // "T" atau "F"
  ispromo: string; // "T" atau "F"
  productimages: ProductImage[];
}

interface PromoResponse {
  status: string; // "success"
  message: string;
  data: {
    promo: Promo[];
  };
}

export async function GET() {
  try {
    const res = await fetch(`${process.env.API_URL}/products/website/promo`, {
      cache: "no-store", // selalu fresh
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const json: PromoResponse = await res.json();

    if (!json.data) {
      return NextResponse.json({ error: "No banner found" }, { status: 404 });
    }

    return NextResponse.json(json.data.promo);
  } catch (error) {
    console.error("Fetch banner error:", error);
    return NextResponse.json(
      { error: "Failed to fetch banners" },
      { status: 500 }
    );
  }
}
