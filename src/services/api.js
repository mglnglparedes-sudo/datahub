
const API_URL = "https://jsonplaceholder.typicode.com";

// Obtener usuarios
export const getUsers = async () => {
  const response = await fetch(`${API_URL}/users`);
  if (!response.ok) throw new Error("Error al obtener usuarios");
  return response.json();
};

// Obtener publicaciones
export const getPosts = async () => {
  const response = await fetch(`${API_URL}/posts`);
  if (!response.ok) throw new Error("Error al obtener publicaciones");
  return response.json();
};

// Obtener publicaciones de un usuario
export const getUserPosts = async (userId) => {
  const response = await fetch(`${API_URL}/posts?userId=${userId}`);
  if (!response.ok) throw new Error("Error al obtener publicaciones");
  return response.json();
};

// Crear publicación
export const createPost = async (post) => {
  const response = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post)
  });
  if (!response.ok) throw new Error("Error al crear publicación");
  return response.json();
};

// Editar publicación
export const updatePost = async (id, post) => {
  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post)
  });
  if (!response.ok) throw new Error("Error al editar publicación");
  return response.json();
};

// Eliminar publicación
export const deletePost = async (id) => {
  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) throw new Error("Error al eliminar publicación");
  return true;
};
