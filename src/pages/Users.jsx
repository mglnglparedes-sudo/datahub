
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers } from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch {
        setError("No fue posible cargar los usuarios.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return (
    <main className="container">
      <div className="page-heading">
        <span className="eyebrow">COMUNIDAD DATAHUB</span>
        <h1>Usuarios</h1>
        <p>Explora los perfiles registrados en la plataforma.</p>
      </div>

      {loading && <p className="status">Cargando usuarios...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && users.length === 0 && (
        <p className="status">No hay usuarios disponibles.</p>
      )}

      <section className="users-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="avatar">
              {user.name.charAt(0)}
            </div>

            <h2>{user.name}</h2>
            <p className="user-email">{user.email}</p>

            <div className="user-company">
              <span>Empresa</span>
              <strong>{user.company.name}</strong>
            </div>

            <Link
              to={`/usuarios/${user.id}`}
              className="btn-primary card-button"
            >
              Ver publicaciones
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Users;
