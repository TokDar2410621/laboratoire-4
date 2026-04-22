import Comment from "@/components/Comment";

describe("<Comment />", () => {
  it("affiche le contenu du commentaire", () => {
    cy.mount(<Comment contenu="Excellent article!" />);
    cy.get('[data-cy="comment-contenu"]').should(
      "have.text",
      "Excellent article!",
    );
  });
});
