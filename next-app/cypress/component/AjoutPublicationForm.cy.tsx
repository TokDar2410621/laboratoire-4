import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import AjoutPublicationForm from "@/components/AjoutPublicationForm";
import type { AjoutPublicationResultat } from "@/app/publications/ajouter/actions";

const noopAction = async (): Promise<AjoutPublicationResultat> => ({
  succes: false,
});

const mockRouter = {
  push: () => {},
  replace: () => {},
  refresh: () => {},
  back: () => {},
  forward: () => {},
  prefetch: () => {},
};

describe("<AjoutPublicationForm />", () => {
  it("rend les trois champs titre, auteur, contenu", () => {
    cy.mount(
      <AppRouterContext.Provider value={mockRouter}>
        <AjoutPublicationForm action={noopAction} />
      </AppRouterContext.Provider>,
    );
    cy.get('[data-cy="input-titre"]').should("exist");
    cy.get('[data-cy="input-auteur"]').should("exist");
    cy.get('[data-cy="input-contenu"]').should("exist");
    cy.get('[data-cy="submit-publication"]').should("contain", "Publier");
  });
});
