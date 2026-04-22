import { NextResponse } from "next/server";
import {
  modifierPublication,
  obtenirPublication,
  supprimerPublication,
} from "@/lib/store";
import type { NouvellePublication } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  const { id } = await params;
  const publication = await obtenirPublication(id);
  if (!publication) {
    return NextResponse.json({ erreur: "Publication introuvable" }, { status: 404 });
  }
  return NextResponse.json(publication);
}

export async function PUT(request: Request, { params }: Ctx) {
  const { id } = await params;
  const body = (await request.json()) as Partial<NouvellePublication>;
  const mise = await modifierPublication(id, body);
  if (!mise) {
    return NextResponse.json({ erreur: "Publication introuvable" }, { status: 404 });
  }
  return NextResponse.json(mise);
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const { id } = await params;
  const ok = await supprimerPublication(id);
  if (!ok) {
    return NextResponse.json({ erreur: "Publication introuvable" }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
