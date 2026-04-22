import Link from "next/link";

type Props = {
  id: string;
  titre: string;
  contenu: string;
};

export default function BlogCard({ id, titre, contenu }: Props) {
  return (
    <div className="col-12 col-lg-4" data-cy="blog-card">
      <div className="card h-100 border-2 border-dark overflow-hidden position-relative">
        <div className="card-header text-white rounded-0 py-2 px-3">
          <h5 className="card-title m-0 fw-bold" data-cy="card-title">
            {titre}
          </h5>
        </div>
        <div className="card-body">
          <p className="card-text" data-cy="card-excerpt">
            {contenu.substring(0, 150)}...
          </p>
          <Link
            href={`/publications/${id}`}
            className="stretched-link"
            aria-label={`Lire ${titre}`}
          />
        </div>
      </div>
    </div>
  );
}
