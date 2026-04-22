"use client";

import { useEffect, useState } from "react";
import Comment from "./Comment";
import { fetchCommentaires } from "@/lib/apiClient";
import type { Commentaire } from "@/lib/types";

type Props = {
  publicationId: string;
  commentairesInitiaux: Commentaire[];
  refreshKey: number;
};

export default function CommentList({
  publicationId,
  commentairesInitiaux,
  refreshKey,
}: Props) {
  const [commentaires, setCommentaires] =
    useState<Commentaire[]>(commentairesInitiaux);

  useEffect(() => {
    fetchCommentaires(publicationId)
      .then(setCommentaires)
      .catch(() => {});
  }, [publicationId, refreshKey]);

  if (commentaires.length === 0) {
    return (
      <p className="text-muted" data-cy="no-comments">
        Aucun commentaire pour le moment.
      </p>
    );
  }

  return (
    <div className="comments-list" data-cy="comments-list">
      {commentaires.map((c) => (
        <Comment key={c.id} contenu={c.contenu} datePublication={c.datePublication} />
      ))}
    </div>
  );
}
