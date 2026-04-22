import Header from "@/components/Header";

describe("<Header />", () => {
  it("affiche la marque et les liens de navigation", () => {
    cy.mount(<Header />);
    cy.contains(".navbar-brand", "CEPI Blog").should("be.visible");
    cy.get('a[href="/publications/ajouter"]').should("exist");
  });
});
