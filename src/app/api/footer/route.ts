import { NextResponse } from "next/server";

export interface SocialMedia {
  name: string;
  icon: string;
  url: string;
}

export interface FooterItem {
  NAMA_WEBSITE: string;
  LOGO_WEBSITE: string;
  ALAMAT_WEBSITE: string;
  JAM_OPERASIONAL_WEBSITE: string;
  EMAIL_WEBSITE: string;
  TELP_WEBSITE: number;
  MEDIA_SOSIAL_WEBSITE: SocialMedia[];
  LAPAK_WEBSITE: SocialMedia[];
  TENTANG_WEBSITE: string;
}

interface FooterResponse {
  status: string;
  data: FooterItem;
}

export async function GET() {
  try {
    const res = await fetch(`${process.env.API_URL}/web/pengaturan`, {
      cache: "no-store", // selalu fresh
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const json: FooterResponse = await res.json();

    if (!json.data) {
      return NextResponse.json(
        { error: "No footer data found" },
        { status: 404 }
      );
    }

    console.log("Footer data fetched successfully:", json.data);

    return NextResponse.json(json.data);
  } catch (error) {
    console.error("Fetch footer error:", error);
    return NextResponse.json(
      { error: "Failed to fetch footer data" },
      { status: 500 }
    );
  }
}
