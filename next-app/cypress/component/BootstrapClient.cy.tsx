import BootstrapClient from "@/components/BootstrapClient";

describe("<BootstrapClient />", () => {
  it("se monte sans crash (ne rend aucun DOM visible)", () => {
    cy.mount(
      <div data-cy="wrapper">
        <BootstrapClient />
      </div>,
    );
    cy.get('[data-cy="wrapper"]').should("exist");
  });
});
