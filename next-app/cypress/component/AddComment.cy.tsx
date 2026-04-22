import AddComment from "@/components/AddComment";
import type { AjoutCommentaireResultat } from "@/app/publications/[id]/actions";

const noopAction = async (): Promise<AjoutCommentaireResultat> => ({
  succes: false,
});

describe("<AddComment />", () => {
  it("rend le formulaire d'ajout avec textarea et bouton", () => {
    cy.mount(
      <AddComment
        publicationId="42"
        action={noopAction}
        onCommentAdded={() => {}}
      />,
    );
    cy.get('[data-cy="comment-textarea"]').should("exist");
    cy.get('[data-cy="comment-submit"]').should("contain", "Submit");
  });
});
