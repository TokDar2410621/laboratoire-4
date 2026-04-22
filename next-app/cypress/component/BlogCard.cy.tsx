import BlogCard from "@/components/BlogCard";

describe("<BlogCard />", () => {
  it("affiche le titre et un lien vers la page détail", () => {
    cy.mount(
      <BlogCard id="abc" titre="Mon titre" contenu="Lorem ipsum dolor sit amet" />,
    );
    cy.get('[data-cy="card-title"]').should("have.text", "Mon titre");
    cy.get("a.stretched-link").should(
      "have.attr",
      "href",
      "/publications/abc",
    );
  });
});
