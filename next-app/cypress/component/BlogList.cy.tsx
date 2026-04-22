import BlogList from "@/components/BlogList";
import type { Publication } from "@/lib/types";

const publications: Publication[] = [
  { id: "1", titre: "Alpha", auteur: "A", datePublication: "2024-01-01", contenu: "aaa" },
  { id: "2", titre: "Beta", auteur: "B", datePublication: "2024-02-01", contenu: "bbb" },
];

describe("<BlogList />", () => {
  beforeEach(() => {
    cy.intercept("GET", "/api/publications", { body: publications });
  });

  it("affiche une carte par publication initiale", () => {
    cy.mount(<BlogList publicationsInitiales={publications} />);
    cy.get('[data-cy="blog-card"]').should("have.length", 2);
  });
});
