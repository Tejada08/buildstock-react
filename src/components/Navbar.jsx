
import { Link } from "react-router-dom"

const Navbar = () => (
<nav className="navbar">
<Link to="/">Inicio</Link>
<Link to="/productos">Productos</Link>
<Link to="/pedidos">Pedidos</Link>
<Link to="/proveedores">Proveedores</Link>
</nav>
)
export default Navbar
