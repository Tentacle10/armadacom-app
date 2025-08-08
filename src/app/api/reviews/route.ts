// src/app/api/reviews/route.ts
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const CACHE_FILE = path.join(process.cwd(), "public/data/reviews.json");
const CACHE_TTL = 7 * 24 * 60 * 60 * 1000; // 7 hari (ms)

type SerpApiReview = {
  user: {
    name: string;
    link: string;
    thumbnail: string;
  };
  rating: number;
  date: string;
  snippet?: string;
};

export async function GET() {
  try {
    const apiKey = process.env.SERPAPI_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing SERPAPI_KEY" },
        { status: 500 }
      );
    }

    // 1️⃣ Cek cache
    if (fs.existsSync(CACHE_FILE)) {
      const cacheData = JSON.parse(fs.readFileSync(CACHE_FILE, "utf-8"));
      const cacheAge = Date.now() - cacheData.lastUpdated;
      if (cacheAge < CACHE_TTL) {
        console.log("📦 Menggunakan cache review (tidak hitung kuota SerpApi)");
        return NextResponse.json(cacheData.reviews);
      }
    }

    // 2️⃣ Ambil data dari SerpApi
    console.log("🌐 Fetch review baru dari SerpApi...");
    const dataId = "0x2e7aa1aaad2dd44d:0x6a66eadf4d7bc6e0"; // Armada Computer
    const url = `https://serpapi.com/search.json?engine=google_maps_reviews&hl=id&data_id=${dataId}&sort_by=newestFirst&api_key=${apiKey}`;

    const res = await fetch(url);
    const json = await res.json();

    if (!json.reviews) {
      return NextResponse.json({ error: "No reviews found" }, { status: 404 });
    }

    const reviewsRaw = json.reviews as SerpApiReview[];

    // 3️⃣ Single pass: pisahkan 5-star & 4-star yang ada teksnya
    const fiveStar: SerpApiReview[] = [];
    const fourStar: SerpApiReview[] = [];

    for (const r of reviewsRaw) {
      if ((r.snippet?.trim() ?? "") === "") continue; // skip kalau teks kosong
      if (r.rating === 5) {
        fiveStar.push(r);
      } else if (r.rating === 4) {
        fourStar.push(r);
      }
    }

    // 4️⃣ Gabungkan dengan prioritas 5-star dulu
    let selected: SerpApiReview[] = [];
    if (fiveStar.length >= 10) {
      selected = fiveStar.slice(0, 10);
    } else {
      selected = [...fiveStar, ...fourStar].slice(0, 10);
    }

    // 5️⃣ Mapping ke format akhir
    const reviews = selected.map((r) => ({
      name: r.user.name,
      profileUrl: r.user.link,
      avatar: r.user.thumbnail,
      rating: r.rating,
      date: r.date,
      text: r.snippet || "",
    }));

    // 6️⃣ Simpan ke cache
    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
    fs.writeFileSync(
      CACHE_FILE,
      JSON.stringify({ lastUpdated: Date.now(), reviews }, null, 2)
    );

    return NextResponse.json(reviews);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
