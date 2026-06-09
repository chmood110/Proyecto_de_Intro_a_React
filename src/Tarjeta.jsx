function Tarjeta() {
  const nombre = "NOMBRE uno xd";
  const profesion = "Estudiante";
  const mensaje =
    "Ejemplo de tarjeta de presentación.";

  return (
    <section className="profile-card">
      <div className="profile-glow"></div>

      <div className="profile-content">
        <div className="profile-avatar">AA</div>

        <p className="profile-label">Tarjeta de presentación</p>

        <h1>{nombre}</h1>

        <h2>{profesion}</h2>

        <p className="profile-message">{mensaje}</p>

        <div className="profile-tags">
          <span>React</span>
          <span>JSX</span>
          <span>Frontend</span>
        </div>
      </div>
    </section>
  );
}

export default Tarjeta;
