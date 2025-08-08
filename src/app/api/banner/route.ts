import { NextResponse } from "next/server";

export interface BannerItem {
  id: number;
  t_banner_header: string;
  t_banner_desc: string;
  t_banner_image: string;
  t_banner_status: string;
  t_banner_created: string | null;
}

interface BannerResponse {
  status: string;
  data: BannerItem[];
}

export async function GET() {
  try {
    const res = await fetch(`${process.env.API_URL}/web/banner/active`, {
      cache: "no-store", // selalu fresh
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const json: BannerResponse = await res.json();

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
