
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        DataHub
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/usuarios">Usuarios</NavLink>
        <NavLink to="/publicaciones">Publicaciones</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
