import Link from "next/link";

export default function Header() {
  return (
    <header className="border-bottom border-2 py-2">
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <Link className="navbar-brand p-0 fw-bold fs-3" href="/">
            CEPI Blog
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-label="Ouvrir le menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarContent"
          >
            <ul className="navbar-nav mb-2 mb-lg-0 text-center fw-bold">
              <li className="nav-item px-3">
                <Link className="nav-link" href="/">
                  Accueil
                </Link>
              </li>
              <li className="nav-item px-3">
                <Link className="nav-link" href="/publications/ajouter">
                  Publier
                </Link>
              </li>
            </ul>
          </div>

          <div className="d-none d-lg-block">
            <i className="bi bi-person-circle fs-2"></i>
          </div>
        </div>
      </nav>
    </header>
  );
}
