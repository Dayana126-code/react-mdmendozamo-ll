function SobreMi() {
  return (
    <section id="sobre-mi" className="bg-light py-5">
      <div className="container">

        <h2 className="text-center fw-bold mb-5">
          Sobre mí
        </h2>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <i className="bi bi-person-heart fs-2 mb-3"></i>
                <h4>Descripción personal</h4>
                <p>
                  Soy una persona responsable, respetuosa y dedicada.
                  Me gusta aprender cosas nuevas, trabajar en equipo
                  y enfrentar nuevos retos.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <i className="bi bi-bullseye fs-2 mb-3"></i>
                <h4>Objetivos laborales</h4>
                <p>
                  Mi objetivo es adquirir experiencia, fortalecer mis
                  conocimientos y desarrollar habilidades que me
                  permitan crecer personal y profesionalmente.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <i className="bi bi-lightbulb fs-2 mb-3"></i>
                <h4>Intereses</h4>
                <p>
                  Me interesa la tecnología, la informática,
                  el diseño web y el aprendizaje de nuevas herramientas.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <i className="bi bi-star fs-2 mb-3"></i>
                <h4>Fortalezas</h4>
                <p>
                  Responsabilidad, comunicación, creatividad,
                  compromiso, organización y trabajo en equipo.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SobreMi;