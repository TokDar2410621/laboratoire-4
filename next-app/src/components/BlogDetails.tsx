import type { Publication } from "@/lib/types";

type Props = { publication: Publication };

export default function BlogDetails({ publication }: Props) {
  return (
    <div data-cy="blog-details">
      <div className="text-center mb-5">
        <h1
          id="publication-titre"
          className="display-4 fw-bold"
          data-cy="publication-titre"
        >
          {publication.titre}
        </h1>
        <p className="text-muted">
          par <span data-cy="publication-auteur">{publication.auteur}</span> —{" "}
          <span data-cy="publication-date">{publication.datePublication}</span>
        </p>
      </div>
      <div className="row justify-content-center mb-5">
        <div className="col-lg-10">
          <p
            id="publication-contenu"
            className="lead"
            data-cy="publication-contenu"
          >
            {publication.contenu}
          </p>
        </div>
      </div>
    </div>
  );
}
