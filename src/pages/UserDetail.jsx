
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUsers, getUserPosts } from "../services/api";

function UserDetail() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const [users, userPosts] = await Promise.all([
          getUsers(),
          getUserPosts(id)
        ]);

        const selectedUser = users.find(
          (item) => item.id === Number(id)
        );

        if (!selectedUser) {
          setError("No se encontró este usuario.");
          return;
        }

        setUser(selectedUser);
        setPosts(userPosts);
      } catch {
        setError("No se pudo cargar la información del usuario.");
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [id]);

  if (loading) {
    return <main className="container"><p className="status">Cargando información...</p></main>;
  }

  if (error) {
    return <main className="container"><p className="message error">{error}</p></main>;
  }

  return (
    <main className="container">
      <Link to="/usuarios" className="back-link">← Volver a usuarios</Link>

      <section className="detail-header">
        <div className="avatar">{user.name.charAt(0)}</div>
        <div>
          <span className="eyebrow">PERFIL DE USUARIO</span>
          <h1>{user.name}</h1>
          <p>{user.email}</p>
          <p>{user.company.name}</p>
        </div>
      </section>

      <div className="page-heading">
        <h2>Publicaciones de {user.name}</h2>
        <p>{posts.length} publicaciones encontradas</p>
      </div>

      {posts.length === 0 ? (
        <p className="status">Este usuario todavía no tiene publicaciones.</p>
      ) : (
        <section className="posts-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <span className="post-number">PUBLICACIÓN #{post.id}</span>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default UserDetail;
