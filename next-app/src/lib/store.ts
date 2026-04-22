import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type {
  Commentaire,
  NouveauCommentaire,
  NouvellePublication,
  Publication,
} from "./types";

type Database = {
  publications: Publication[];
  commentaires: Commentaire[];
};

const DB_PATH = path.join(process.cwd(), "data", "db.json");

async function lireDb(): Promise<Database> {
  const raw = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(raw) as Database;
}

async function ecrireDb(db: Database): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

function nouvelId(): string {
  return randomUUID();
}

export async function listerPublications(): Promise<Publication[]> {
  const db = await lireDb();
  return db.publications;
}

export async function obtenirPublication(
  id: string,
): Promise<Publication | null> {
  const db = await lireDb();
  return db.publications.find((p) => p.id === id) ?? null;
}

export async function creerPublication(
  data: NouvellePublication,
): Promise<Publication> {
  const db = await lireDb();
  const publication: Publication = { id: nouvelId(), ...data };
  db.publications.push(publication);
  await ecrireDb(db);
  return publication;
}

export async function modifierPublication(
  id: string,
  data: Partial<NouvellePublication>,
): Promise<Publication | null> {
  const db = await lireDb();
  const idx = db.publications.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const mise = { ...db.publications[idx], ...data, id };
  db.publications[idx] = mise;
  await ecrireDb(db);
  return mise;
}

export async function supprimerPublication(id: string): Promise<boolean> {
  const db = await lireDb();
  const avant = db.publications.length;
  db.publications = db.publications.filter((p) => p.id !== id);
  db.commentaires = db.commentaires.filter((c) => c.publicationId !== id);
  if (db.publications.length === avant) return false;
  await ecrireDb(db);
  return true;
}

export async function listerCommentaires(
  publicationId: string,
): Promise<Commentaire[]> {
  const db = await lireDb();
  return db.commentaires.filter((c) => c.publicationId === publicationId);
}

export async function creerCommentaire(
  data: NouveauCommentaire,
): Promise<Commentaire> {
  const db = await lireDb();
  const commentaire: Commentaire = { id: nouvelId(), ...data };
  db.commentaires.push(commentaire);
  await ecrireDb(db);
  return commentaire;
}
