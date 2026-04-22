"use server";

import { revalidatePath } from "next/cache";
import { creerCommentaire } from "@/lib/store";
import type { Commentaire } from "@/lib/types";

export type AjoutCommentaireResultat = {
  succes: boolean;
  erreur?: string;
  commentaire?: Commentaire;
};

export async function ajouterCommentaire(
  _prevState: AjoutCommentaireResultat | null,
  formData: FormData,
): Promise<AjoutCommentaireResultat> {
  const publicationId = String(formData.get("publicationId") ?? "").trim();
  const contenu = String(formData.get("contenu") ?? "").trim();

  if (!publicationId || !contenu) {
    return { succes: false, erreur: "Le commentaire ne peut pas être vide." };
  }

  const commentaire = await creerCommentaire({
    publicationId,
    contenu,
    datePublication: new Date().toISOString().split("T")[0],
  });

  revalidatePath(`/publications/${publicationId}`);
  return { succes: true, commentaire };
}
