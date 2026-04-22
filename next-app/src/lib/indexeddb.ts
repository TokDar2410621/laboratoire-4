"use client";

import Dexie, { type Table } from "dexie";
import type { Commentaire, Publication } from "./types";

class BlogDb extends Dexie {
  publications!: Table<Publication, string>;
  commentaires!: Table<Commentaire, string>;

  constructor() {
    super("cepi-blog");
    this.version(1).stores({
      publications: "id, titre, auteur, datePublication",
      commentaires: "id, publicationId, datePublication",
    });
  }
}

let instance: BlogDb | null = null;

export function getDb(): BlogDb {
  if (typeof window === "undefined") {
    throw new Error("IndexedDB n'est disponible que dans le navigateur");
  }
  if (!instance) instance = new BlogDb();
  return instance;
}

export async function mettreEnCachePublications(
  publications: Publication[],
): Promise<void> {
  const db = getDb();
  await db.publications.bulkPut(publications);
}

export async function mettreEnCachePublication(
  publication: Publication,
): Promise<void> {
  const db = getDb();
  await db.publications.put(publication);
}

export async function retirerPublicationDuCache(id: string): Promise<void> {
  const db = getDb();
  await db.transaction("rw", db.publications, db.commentaires, async () => {
    await db.publications.delete(id);
    const aRetirer = await db.commentaires
      .where("publicationId")
      .equals(id)
      .primaryKeys();
    await db.commentaires.bulkDelete(aRetirer);
  });
}

export async function mettreEnCacheCommentaires(
  commentaires: Commentaire[],
): Promise<void> {
  const db = getDb();
  await db.commentaires.bulkPut(commentaires);
}

export async function mettreEnCacheCommentaire(
  commentaire: Commentaire,
): Promise<void> {
  const db = getDb();
  await db.commentaires.put(commentaire);
}

export async function obtenirPublicationsEnCache(): Promise<Publication[]> {
  const db = getDb();
  return db.publications.toArray();
}

export async function obtenirCommentairesEnCache(
  publicationId: string,
): Promise<Commentaire[]> {
  const db = getDb();
  return db.commentaires
    .where("publicationId")
    .equals(publicationId)
    .toArray();
}
