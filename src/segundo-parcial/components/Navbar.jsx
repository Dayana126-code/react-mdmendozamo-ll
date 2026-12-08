function Navbar() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top shadow">
        <div className="container">

          <a className="navbar-brand fw-bold" href="#perfil">
            <i className="bi bi-person-vcard-fill me-2"></i>
            Mi Hoja de Vida
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
            aria-controls="menu"
            aria-expanded="false"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <a className="nav-link text-white" href="#perfil">
                  Perfil
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link text-white" href="#sobre-mi">
                  Sobre mí
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link text-white" href="#formacion">
                  Formación
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link text-white" href="#habilidades">
                  Habilidades
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link text-white" href="#contacto">
                  Contacto
                </a>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;