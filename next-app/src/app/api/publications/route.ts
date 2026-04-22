import { NextResponse } from "next/server";
import { creerPublication, listerPublications } from "@/lib/store";
import type { NouvellePublication } from "@/lib/types";

export async function GET() {
  const publications = await listerPublications();
  return NextResponse.json(publications);
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<NouvellePublication>;
  if (!body.titre || !body.auteur || !body.contenu) {
    return NextResponse.json(
      { erreur: "titre, auteur et contenu sont requis" },
      { status: 400 },
    );
  }
  const publication = await creerPublication({
    titre: body.titre,
    auteur: body.auteur,
    contenu: body.contenu,
    datePublication:
      body.datePublication ?? new Date().toISOString().split("T")[0],
  });
  return NextResponse.json(publication, { status: 201 });
}
