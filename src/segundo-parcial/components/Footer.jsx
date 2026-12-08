function Footer() {
  return (
    <footer className="py-5">
      <div className="container text-center">

        <div className="mb-3">
          <i className="bi bi-person-vcard-fill fs-1"></i>
        </div>

        <h5 className="fw-bold text-white mb-2">
          Michel Dayana Mendoza Molina
        </h5>

        <p className="mb-4 text-white-50">
          Estudiante de Sistemas | Aprendiendo y creciendo cada día.
        </p>

        <div className="d-flex justify-content-center gap-4 mb-4">

          <a
            href="https://www.instagram.com/_dayanita29/"
            className="text-white text-decoration-none"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <i className="bi bi-instagram fs-4"></i>
          </a>

          <a
            href="https://github.com/Dayana126-code/react-mdmendozamo-ll"
            className="text-white text-decoration-none"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="bi bi-github fs-4"></i>
          </a>

          <a
            href="mailto:mdmendozamo@ufpso.edu.co"
            className="text-white text-decoration-none"
            aria-label="Correo electrónico"
          >
            <i className="bi bi-envelope-fill fs-4"></i>
          </a>

        </div>

        <hr className="border-light opacity-25" />

        <p className="text-white-50 small mb-0">
          © 2026 Michel Dayana Mendoza Molina. Todos los derechos reservados.
        </p>

      </div>
    </footer>
  );
}

export default Footer;