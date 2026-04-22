import { notFound } from "next/navigation";
import PublicationDetail from "@/components/PublicationDetail";
import { listerCommentaires, obtenirPublication } from "@/lib/store";
import { ajouterCommentaire } from "./actions";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const publication = await obtenirPublication(id);

  if (!publication) {
    notFound();
  }

  const commentaires = await listerCommentaires(id);

  return (
    <PublicationDetail
      publication={publication}
      commentairesInitiaux={commentaires}
      ajouterCommentaireAction={ajouterCommentaire}
    />
  );
}
