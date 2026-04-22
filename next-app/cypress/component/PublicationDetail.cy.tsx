import PublicationDetail from "@/components/PublicationDetail";
import type { AjoutCommentaireResultat } from "@/app/publications/[id]/actions";
import type { Commentaire, Publication } from "@/lib/types";

const publication: Publication = {
  id: "42",
  titre: "Article",
  auteur: "D",
  datePublication: "2026-04-22",
  contenu: "texte",
};

const commentaires: Commentaire[] = [];

const noopAction = async (): Promise<AjoutCommentaireResultat> => ({
  succes: false,
});

describe("<PublicationDetail />", () => {
  beforeEach(() => {
    cy.intercept("GET", "/api/publications/42/commentaires", { body: [] });
  });

  it("affiche la publication et le formulaire d'ajout de commentaire", () => {
    cy.mount(
      <PublicationDetail
        publication={publication}
        commentairesInitiaux={commentaires}
        ajouterCommentaireAction={noopAction}
      />,
    );
    cy.get('[data-cy="publication-titre"]').should("have.text", "Article");
    cy.get('[data-cy="add-comment-form"]').should("exist");
  });
});
