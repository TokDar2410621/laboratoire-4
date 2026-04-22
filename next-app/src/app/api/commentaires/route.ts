import { NextResponse } from "next/server";
import { creerCommentaire } from "@/lib/store";
import type { NouveauCommentaire } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<NouveauCommentaire>;
  if (!body.publicationId || !body.contenu) {
    return NextResponse.json(
      { erreur: "publicationId et contenu sont requis" },
      { status: 400 },
    );
  }
  const commentaire = await creerCommentaire({
    publicationId: body.publicationId,
    contenu: body.contenu,
    datePublication:
      body.datePublication ?? new Date().toISOString().split("T")[0],
  });
  return NextResponse.json(commentaire, { status: 201 });
}
