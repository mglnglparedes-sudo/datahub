
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Posts from "./pages/Posts";
import UserDetail from "./pages/UserDetail";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/usuarios" element={<Users />} />
        <Route path="/usuarios/:id" element={<UserDetail />} />
        <Route path="/publicaciones" element={<Posts />} />
        <Route
          path="*"
          element={
            <main className="container">
              <h1>Página no encontrada</h1>
              <p>La dirección que buscas no existe.</p>
            </main>
          }
        />
      </Routes>

      <footer className="footer">
        DataHub © 2026 · Desarrollado con React y JSONPlaceholder
      </footer>
    </BrowserRouter>
  );
}

export default App;
