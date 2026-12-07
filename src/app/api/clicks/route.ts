import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

export const dynamic = "force-dynamic";

// 링크별 클릭 수 조회: { "github": 12, "blog": 3, ... }
export async function GET() {
  try {
    const db = await getDb();
    const docs = await db.collection<ClickDoc>("clicks").find().toArray();
    return NextResponse.json(Object.fromEntries(docs.map((d) => [d._id, d.count])));
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
