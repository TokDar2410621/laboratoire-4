"use client";

import type {
  Commentaire,
  NouveauCommentaire,
  NouvellePublication,
  Publication,
} from "./types";
import {
  mettreEnCacheCommentaire,
  mettreEnCacheCommentaires,
  mettreEnCachePublication,
  mettreEnCachePublications,
  obtenirCommentairesEnCache,
  obtenirPublicationsEnCache,
  retirerPublicationDuCache,
} from "./indexeddb";

async function jsonOrThrow<T>(r: Response): Promise<T> {
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as T;
}

export async function fetchPublications(): Promise<Publication[]> {
  try {
    const data = await jsonOrThrow<Publication[]>(
      await fetch("/api/publications", { cache: "no-store" }),
    );
    await mettreEnCachePublications(data);
    return data;
  } catch {
    return obtenirPublicationsEnCache();
  }
}

export async function fetchPublication(id: string): Promise<Publication> {
  const data = await jsonOrThrow<Publication>(
    await fetch(`/api/publications/${id}`, { cache: "no-store" }),
  );
  await mettreEnCachePublication(data);
  return data;
}

export async function fetchCommentaires(
  publicationId: string,
): Promise<Commentaire[]> {
  try {
    const data = await jsonOrThrow<Commentaire[]>(
      await fetch(`/api/publications/${publicationId}/commentaires`, {
        cache: "no-store",
      }),
    );
    await mettreEnCacheCommentaires(data);
    return data;
  } catch {
    return obtenirCommentairesEnCache(publicationId);
  }
}

export async function creerPublication(
  data: NouvellePublication,
): Promise<Publication> {
  const publication = await jsonOrThrow<Publication>(
    await fetch("/api/publications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  );
  await mettreEnCachePublication(publication);
  return publication;
}

export async function modifierPublication(
  id: string,
  data: Partial<NouvellePublication>,
): Promise<Publication> {
  const publication = await jsonOrThrow<Publication>(
    await fetch(`/api/publications/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  );
  await mettreEnCachePublication(publication);
  return publication;
}

export async function supprimerPublication(id: string): Promise<void> {
  const r = await fetch(`/api/publications/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  await retirerPublicationDuCache(id);
}

export async function creerCommentaire(
  data: NouveauCommentaire,
): Promise<Commentaire> {
  const commentaire = await jsonOrThrow<Commentaire>(
    await fetch("/api/commentaires", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  );
  await mettreEnCacheCommentaire(commentaire);
  return commentaire;
}
