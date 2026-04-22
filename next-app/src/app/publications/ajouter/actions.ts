"use server";

import { revalidatePath } from "next/cache";
import { creerPublication } from "@/lib/store";
import type { Publication } from "@/lib/types";

export type AjoutPublicationResultat = {
  succes: boolean;
  erreur?: string;
  publication?: Publication;
};

export async function ajouterPublication(
  _prevState: AjoutPublicationResultat | null,
  formData: FormData,
): Promise<AjoutPublicationResultat> {
  const titre = String(formData.get("titre") ?? "").trim();
  const auteur = String(formData.get("auteur") ?? "").trim();
  const contenu = String(formData.get("contenu") ?? "").trim();

  if (!titre || !auteur || !contenu) {
    return { succes: false, erreur: "Tous les champs sont requis." };
  }

  const publication = await creerPublication({
    titre,
    auteur,
    contenu,
    datePublication: new Date().toISOString().split("T")[0],
  });

  revalidatePath("/");
  revalidatePath(`/publications/${publication.id}`);

  return { succes: true, publication };
}
