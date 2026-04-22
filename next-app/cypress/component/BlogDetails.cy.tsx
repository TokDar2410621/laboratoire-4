import BlogDetails from "@/components/BlogDetails";

describe("<BlogDetails />", () => {
  it("affiche titre, auteur et contenu", () => {
    cy.mount(
      <BlogDetails
        publication={{
          id: "1",
          titre: "Mon article",
          auteur: "Darius",
          datePublication: "2026-04-22",
          contenu: "Contenu complet.",
        }}
      />,
    );
    cy.get('[data-cy="publication-titre"]').should("have.text", "Mon article");
    cy.get('[data-cy="publication-auteur"]').should("have.text", "Darius");
    cy.get('[data-cy="publication-contenu"]').should(
      "contain",
      "Contenu complet.",
    );
  });
});
