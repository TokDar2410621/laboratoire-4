import Footer from "@/components/Footer";

describe("<Footer />", () => {
  it("affiche le texte CEPI", () => {
    cy.mount(<Footer />);
    cy.contains("Centre d'Expertise").should("be.visible");
  });
});
