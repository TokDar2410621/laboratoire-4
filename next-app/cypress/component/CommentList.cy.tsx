import CommentList from "@/components/CommentList";
import type { Commentaire } from "@/lib/types";

const commentaires: Commentaire[] = [
  { id: "1", publicationId: "42", datePublication: "2024-01-01", contenu: "Un" },
  { id: "2", publicationId: "42", datePublication: "2024-01-02", contenu: "Deux" },
];

describe("<CommentList />", () => {
  beforeEach(() => {
    cy.intercept("GET", "/api/publications/42/commentaires", {
      body: commentaires,
    });
  });

  it("rend un commentaire par entrée", () => {
    cy.mount(
      <CommentList
        publicationId="42"
        commentairesInitiaux={commentaires}
        refreshKey={0}
      />,
    );
    cy.get('[data-cy="comment"]').should("have.length", 2);
  });
});
