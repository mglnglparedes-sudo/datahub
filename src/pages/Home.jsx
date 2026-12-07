
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="container">
      <section className="hero">
        <span className="eyebrow">PLATAFORMA DE ADMINISTRACIÓN</span>
        <h1>Bienvenido a <span>DataHub</span></h1>
        <p>
          Administra usuarios y publicaciones desde un solo lugar.
          Consulta información y gestiona contenido fácilmente.
        </p>

        <div className="hero-actions">
          <Link to="/usuarios" className="btn-primary">
            Explorar usuarios
          </Link>
          <Link to="/publicaciones" className="btn-secondary">
            Ver publicaciones
          </Link>
        </div>
      </section>

      <section className="home-grid">
        <Link to="/usuarios" className="feature-card">
          <div className="feature-icon">👥</div>
          <h2>Usuarios</h2>
          <p>Consulta los perfiles, correos y empresas de los usuarios.</p>
          <span>Ver usuarios →</span>
        </Link>

        <Link to="/publicaciones" className="feature-card">
          <div className="feature-icon">📝</div>
          <h2>Publicaciones</h2>
          <p>Crea, edita y elimina publicaciones utilizando JSONPlaceholder.</p>
          <span>Administrar publicaciones →</span>
        </Link>
      </section>
    </main>
  );
}

export default Home;
