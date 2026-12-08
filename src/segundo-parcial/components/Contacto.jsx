import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contacto() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [tipoRespuesta, setTipoRespuesta] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      setRespuesta("Por favor, complete todos los campos.");
      setTipoRespuesta("danger");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      setRespuesta("Por favor, ingrese un correo electrónico válido.");
      setTipoRespuesta("danger");
      return;
    }

    setCargando(true);
    setRespuesta("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: nombre,
          from_email: correo,
          message: mensaje,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setRespuesta("¡Mensaje enviado correctamente! Gracias por contactarme.");
      setTipoRespuesta("success");

      setNombre("");
      setCorreo("");
      setMensaje("");

    } catch (error) {
      console.error("Error al enviar:", error);
      setRespuesta("No se pudo enviar el mensaje. Inténtelo nuevamente.");
      setTipoRespuesta("danger");

    } finally {
      setCargando(false);
    }
  };

  return (
    <section id="contacto" className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-9 col-lg-7">

          <h2 className="text-center mb-3">
            <i className="bi bi-envelope-paper-fill me-2"></i>
            Contacto
          </h2>

          <p className="text-center mb-4">
            ¿Deseas comunicarte conmigo? Envíame un mensaje.
          </p>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">

              <form onSubmit={manejarEnvio}>

                <div className="mb-4">
                  <label className="form-label">
                    <i className="bi bi-person me-2"></i>
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Escriba su nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    <i className="bi bi-envelope me-2"></i>
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="ejemplo@correo.com"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    <i className="bi bi-chat-left-text me-2"></i>
                    Mensaje
                  </label>
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Escriba su mensaje..."
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={cargando}
                >
                  <i className="bi bi-send-fill me-2"></i>
                  {cargando ? "Enviando..." : "Enviar mensaje"}
                </button>

                {respuesta && (
                  <div className={`alert alert-${tipoRespuesta} mt-4 mb-0`}>
                    {respuesta}
                  </div>
                )}

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contacto;