"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AjoutPublicationResultat } from "@/app/publications/ajouter/actions";
import { mettreEnCachePublication } from "@/lib/indexeddb";

type AjouterPublicationAction = (
  prevState: AjoutPublicationResultat | null,
  formData: FormData,
) => Promise<AjoutPublicationResultat>;

type Props = {
  action: AjouterPublicationAction;
};

const etatInitial: AjoutPublicationResultat = { succes: false };

export default function AjoutPublicationForm({ action }: Props) {
  const [state, formAction, enAttente] = useActionState(action, etatInitial);
  const [confirmation, setConfirmation] = useState<FormData | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (state?.succes && state.publication) {
      mettreEnCachePublication(state.publication)
        .catch(() => {})
        .finally(() => {
          router.push("/");
        });
    }
  }, [state, router]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setConfirmation(new FormData(e.currentTarget));
  }

  function confirmer() {
    if (!confirmation) return;
    const data = confirmation;
    setConfirmation(null);
    startTransition(() => {
      formAction(data);
    });
  }

  function annuler() {
    setConfirmation(null);
  }

  return (
    <main className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="display-5 fw-bold mb-4">Ajouter une publication</h1>

          <form
            id="formAjout"
            className="border p-4"
            onSubmit={handleSubmit}
            data-cy="publication-form"
          >
            <div className="mb-3">
              <label htmlFor="titre" className="form-label fw-bold">
                Titre
              </label>
              <input
                type="text"
                className="form-control"
                id="titre"
                name="titre"
                required
                data-cy="input-titre"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="auteur" className="form-label fw-bold">
                Auteur
              </label>
              <input
                type="text"
                className="form-control"
                id="auteur"
                name="auteur"
                required
                data-cy="input-auteur"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="contenu" className="form-label fw-bold">
                Contenu
              </label>
              <textarea
                className="form-control"
                id="contenu"
                name="contenu"
                rows={6}
                required
                data-cy="input-contenu"
              />
            </div>
            {state?.erreur && (
              <div className="alert alert-danger" data-cy="form-error">
                {state.erreur}
              </div>
            )}
            <div className="d-flex justify-content-end">
              <button
                type="submit"
                className="btn btn-primary rounded-0 px-4"
                disabled={enAttente}
                data-cy="submit-publication"
              >
                {enAttente ? "Publication..." : "Publier"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {confirmation && (
        <div
          className="modal d-block"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,.5)" }}
          data-cy="confirm-dialog"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmation</h5>
              </div>
              <div className="modal-body">
                <p>Voulez-vous vraiment publier cet article?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={annuler}
                  data-cy="confirm-cancel"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={confirmer}
                  data-cy="confirm-ok"
                >
                  Confirmer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
