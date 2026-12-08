function Formacion() {
  return (
    <section id="formacion" className="container py-5">

      <h2 className="text-center fw-bold mb-5">
        Formación académica
      </h2>

      <div className="row g-4 justify-content-center">

        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">

              <div className="d-flex align-items-center mb-3">
                <i className="bi bi-book-half fs-1 me-3"></i>
                <div>
                  <h4 className="mb-1">Educación primaria</h4>
                  <span className="text-muted">2012 - 2017</span>
                </div>
              </div>

              <p className="mb-2">
                <i className="bi bi-building me-2"></i>
                Escuela Urbana Mixta
              </p>

              <span className="badge rounded-pill px-3 py-2">
                Finalizada
              </span>

            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">

              <div className="d-flex align-items-center mb-3">
                <i className="bi bi-mortarboard-fill fs-1 me-3"></i>
                <div>
                  <h4 className="mb-1">Educación secundaria</h4>
                  <span className="text-muted">2018 - 2023</span>
                </div>
              </div>

              <p className="mb-2">
                <i className="bi bi-building me-2"></i>
                Colegio Jorge Eliecer Gaitán
              </p>

              <span className="badge rounded-pill px-3 py-2">
                Finalizada
              </span>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Formacion;