"use client";

import { useState } from "react";
import AddComment from "./AddComment";
import BlogDetails from "./BlogDetails";
import CommentList from "./CommentList";
import type {
  AjoutCommentaireResultat,
} from "@/app/publications/[id]/actions";
import type { Commentaire, Publication } from "@/lib/types";

type AjouterCommentaireAction = (
  prevState: AjoutCommentaireResultat | null,
  formData: FormData,
) => Promise<AjoutCommentaireResultat>;

type Props = {
  publication: Publication;
  commentairesInitiaux: Commentaire[];
  ajouterCommentaireAction: AjouterCommentaireAction;
};

export default function PublicationDetail({
  publication,
  commentairesInitiaux,
  ajouterCommentaireAction,
}: Props) {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <main className="container my-5">
      <BlogDetails publication={publication} />
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <h3 className="mb-3">Commentaires</h3>
          <AddComment
            publicationId={publication.id}
            action={ajouterCommentaireAction}
            onCommentAdded={() => setRefreshKey((k) => k + 1)}
          />
          <CommentList
            publicationId={publication.id}
            commentairesInitiaux={commentairesInitiaux}
            refreshKey={refreshKey}
          />
        </div>
      </div>
    </main>
  );
}
