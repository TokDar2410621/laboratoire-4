"use client";

import { useActionState, useEffect, useRef } from "react";
import type { AjoutCommentaireResultat } from "@/app/publications/[id]/actions";
import { mettreEnCacheCommentaire } from "@/lib/indexeddb";

type AjouterCommentaireAction = (
  prevState: AjoutCommentaireResultat | null,
  formData: FormData,
) => Promise<AjoutCommentaireResultat>;

type Props = {
  publicationId: string;
  action: AjouterCommentaireAction;
  onCommentAdded: () => void;
};

const etatInitial: AjoutCommentaireResultat = { succes: false };

export default function AddComment({
  publicationId,
  action,
  onCommentAdded,
}: Props) {
  const [state, formAction, enCours] = useActionState(action, etatInitial);
  const formRef = useRef<HTMLFormElement>(null);
  const dernierId = useRef<string | null>(null);

  useEffect(() => {
    if (state?.succes && state.commentaire && state.commentaire.id !== dernierId.current) {
      dernierId.current = state.commentaire.id;
      mettreEnCacheCommentaire(state.commentaire).catch(() => {});
      onCommentAdded();
      formRef.current?.reset();
    }
  }, [state, onCommentAdded]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="mb-5 border p-3"
      data-cy="add-comment-form"
    >
      <input type="hidden" name="publicationId" value={publicationId} />
      <div className="mb-3">
        <textarea
          name="contenu"
          className="form-control"
          rows={4}
          placeholder="Votre commentaire..."
          required
          data-cy="comment-textarea"
        />
      </div>
      {state?.erreur && (
        <div className="alert alert-danger py-2" data-cy="comment-error">
          {state.erreur}
        </div>
      )}
      <div className="d-flex justify-content-end">
        <button
          type="submit"
          className="btn btn-primary rounded-0 px-4"
          disabled={enCours}
          data-cy="comment-submit"
        >
          {enCours ? "Envoi..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
