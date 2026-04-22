export type Publication = {
  id: string;
  titre: string;
  auteur: string;
  datePublication: string;
  contenu: string;
};

export type Commentaire = {
  id: string;
  publicationId: string;
  datePublication: string;
  contenu: string;
};

export type NouvellePublication = Omit<Publication, "id">;
export type NouveauCommentaire = Omit<Commentaire, "id">;
