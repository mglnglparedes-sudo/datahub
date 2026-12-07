
import { useEffect, useState } from "react";
import {
  getPosts,
  createPost,
  updatePost,
  deletePost
} from "../services/api";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch {
        setError("No se pudieron cargar las publicaciones.");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!title.trim() || !body.trim()) {
      setError("Completa todos los campos antes de continuar.");
      return;
    }

    try {
      if (editingId !== null) {
        const currentPost = posts.find(
          (post) => post.id === editingId
        );

        let updated;

        if (currentPost?.isLocal) {
          updated = {
            ...currentPost,
            title: title.trim(),
            body: body.trim()
          };
        } else {
          updated = await updatePost(editingId, {
            userId: currentPost?.userId || 1,
            id: editingId,
            title: title.trim(),
            body: body.trim()
          });
        }

        setPosts((previous) =>
          previous.map((post) =>
            post.id === editingId ? updated : post
          )
        );

        setMessage("¡Publicación actualizada correctamente!");
      } else {
        const created = await createPost({
          userId: 1,
          title: title.trim(),
          body: body.trim()
        });

        const newPost = {
          ...created,
          id: Date.now(),
          isLocal: true
        };

        setPosts((previous) => [newPost, ...previous]);

        setMessage("¡Publicación creada correctamente!");
      }

      setTitle("");
      setBody("");
      setEditingId(null);
    } catch {
      setError("No se pudo completar la operación.");
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setBody(post.body);
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta publicación?")) {
      return;
    }

    try {
      const postToDelete = posts.find(
        (post) => post.id === id
      );

      if (!postToDelete?.isLocal) {
        await deletePost(id);
      }

      setPosts((previous) =>
        previous.filter((post) => post.id !== id)
      );

      setMessage("¡Publicación eliminada correctamente!");
      setError("");

      if (editingId === id) {
        setEditingId(null);
        setTitle("");
        setBody("");
      }
    } catch {
      setError("No se pudo eliminar la publicación.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setBody("");
    setMessage("");
    setError("");
  };

  return (
    <main className="container">
      <div className="page-heading">
        <span className="eyebrow">GESTIÓN DE CONTENIDO</span>
        <h1>Publicaciones</h1>
        <p>
          Crea, edita y administra las publicaciones de la plataforma.
        </p>
      </div>

      <section className="post-form-card">
        <h2>
          {editingId !== null
            ? "Editar publicación"
            : "Nueva publicación"}
        </h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="post-title">Título</label>

          <input
            id="post-title"
            type="text"
            placeholder="Escribe el título..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label htmlFor="post-body">Contenido</label>

          <textarea
            id="post-body"
            placeholder="Escribe el contenido..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows="4"
            required
          />

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId !== null
                ? "Guardar cambios"
                : "Crear publicación"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="btn-secondary"
                onClick={cancelEdit}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      {message && (
        <p className="message success">{message}</p>
      )}

      {error && (
        <p className="message error">{error}</p>
      )}

      {loading && (
        <p className="status">Cargando publicaciones...</p>
      )}

      {!loading && posts.length === 0 && (
        <p className="status">
          No hay publicaciones disponibles.
        </p>
      )}

      <section className="posts-grid">
        {posts.map((post) => (
          <article className="post-card" key={post.id}>
            <span className="post-number">
              PUBLICACIÓN #{post.id}
            </span>

            <h2>{post.title}</h2>
            <p>{post.body}</p>

            <div className="post-actions">
              <button
                className="btn-edit"
                onClick={() => handleEdit(post)}
              >
                Editar
              </button>

              <button
                className="btn-delete"
                onClick={() => handleDelete(post.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Posts;
