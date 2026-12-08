function Habilidades() {
  return (
    <section id="habilidades" className="bg-light py-5">
      <div className="container">

        <h2 className="text-center fw-bold mb-5">
          Mis habilidades
        </h2>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">

                <h4 className="mb-4">
                  <i className="bi bi-code-slash me-2"></i>
                  Habilidades técnicas
                </h4>

                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-semibold">HTML y CSS</span>
                    <span>70%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      style={{ width: "70%" }}
                    ></div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-semibold">JavaScript</span>
                    <span>50%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      style={{ width: "50%" }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-semibold">React</span>
                    <span>45%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      style={{ width: "45%" }}
                    ></div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">

                <h4 className="mb-4 text-center">
  <i className="bi bi-stars me-2"></i>
  Habilidades personales
</h4>

<div className="row g-3">

  {/* Responsabilidad */}
  <div className="col-12 col-sm-6">
    <div className="card h-100 text-center p-4"
      style={{ backgroundColor: "#FCEAF3" }}>
      <i className="bi bi-check-circle fs-1 mb-3"
        style={{ color: "#D78EAF" }}></i>
      <h5>Responsabilidad</h5>
      <p className="mb-0">
        Cumplimiento de mis compromisos y actividades académicas.
      </p>
    </div>
  </div>

  {/* Organización */}
  <div className="col-12 col-sm-6">
    <div className="card h-100 text-center p-4"
      style={{ backgroundColor: "#EEE5FA" }}>
      <i className="bi bi-calendar-check fs-1 mb-3"
        style={{ color: "#A98ACB" }}></i>
      <h5>Organización</h5>
      <p className="mb-0">
        Capacidad para organizar mis tareas y administrar mi tiempo.
      </p>
    </div>
  </div>

  {/* Tenis de mesa */}
  <div className="col-12">
    <div className="card text-center p-4"
      style={{ backgroundColor: "#E5F4FC" }}>
      <i className="bi bi-trophy fs-1 mb-3"
        style={{ color: "#79B8D9" }}></i>
      <h5>Tenis de mesa</h5>
      <p className="mb-0">
        Práctica deportiva en la universidad, fortaleciendo
        mi concentración, disciplina y constancia.
      </p>
    </div>
  </div>

</div>
              
                <div className="d-flex flex-wrap gap-3">

                  <span className="badge rounded-pill p-3">
                    <i className="bi bi-check-circle me-2"></i>
                    Responsabilidad
                  </span>

                  <span className="badge rounded-pill p-3">
                    <i className="bi bi-palette me-2"></i>
                    Creatividad
                  </span>

                  <span className="badge rounded-pill p-3">
                    <i className="bi bi-chat-dots me-2"></i>
                    Comunicación
                  </span>

                  <span className="badge rounded-pill p-3">
                    <i className="bi bi-people me-2"></i>
                    Trabajo en equipo
                  </span>

                  <span className="badge rounded-pill p-3">
                    <i className="bi bi-calendar-check me-2"></i>
                    Organización
                  </span>

                  <span className="badge rounded-pill p-3">
                    <i className="bi bi-arrow-repeat me-2"></i>
                    Adaptabilidad
                  </span>

                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Habilidades;