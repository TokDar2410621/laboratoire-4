export default function Footer() {
  return (
    <footer className="text-center mt-5 py-4 border-top border-2">
      <div className="container">
        <div className="mb-3">
          <a
            href="#"
            className="mx-2 text-decoration-none"
            aria-label="Facebook"
          >
            <i className="bi bi-facebook fs-4"></i>
          </a>
          <a href="#" className="mx-2 text-decoration-none" aria-label="Twitter">
            <i className="bi bi-twitter fs-4"></i>
          </a>
          <a
            href="#"
            className="mx-2 text-decoration-none"
            aria-label="LinkedIn"
          >
            <i className="bi bi-linkedin fs-4"></i>
          </a>
        </div>
        <p className="mb-1 fw-bold">
          Centre d&apos;Expertise et de Perfectionnement en Informatique
        </p>
        <p className="small mb-0">2026</p>
      </div>
    </footer>
  );
}
