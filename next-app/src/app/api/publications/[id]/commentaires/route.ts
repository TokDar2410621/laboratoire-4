import { NextResponse } from "next/server";
import { listerCommentaires } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  const { id } = await params;
  const commentaires = await listerCommentaires(id);
  return NextResponse.json(commentaires);
}
