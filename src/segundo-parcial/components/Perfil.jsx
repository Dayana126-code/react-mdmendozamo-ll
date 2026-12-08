function Perfil() {
  return (
    <section id="perfil" className="container py-5">
      <div className="row align-items-center justify-content-center g-5">

        <div className="col-md-4 text-center">
          <img
            src="/foto .jpeg"
            alt="Fotografía de perfil"
            className="img-fluid rounded-circle shadow"
            style={{
              width: "260px",
              height: "260px",
              objectFit: "cover",
              objectPosition: "center"
            }}
          />

          <p className="mt-3 mb-0 fw-semibold">
            <i className="bi bi-mortarboard-fill me-2"></i>
            Colegio Jorge Eliecer Gaitán
          </p>
        </div>

        <div className="col-md-7">
          <span className="badge rounded-pill px-3 py-2 mb-3">
            PORTAFOLIO PERSONAL
          </span>

          <h1 className="fw-bold mb-3">
            Michel Dayana Mendoza Molina
          </h1>

          <h4 className="mb-3">
            Estudiante de Sistemas
          </h4>

          <p>
            Soy una persona responsable, dedicada y comprometida
            con mi formación académica. Me interesa aprender sobre
            tecnología, informática y desarrollo web.
          </p>

          <p>
            <i className="bi bi-envelope-fill me-2"></i>
            mdmendozamo@ufpso.edu.co
          </p>

          <a href="#sobre-mi" className="btn btn-primary mt-2">
            Conocer más sobre mí
            <i className="bi bi-arrow-right ms-2"></i>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Perfil;