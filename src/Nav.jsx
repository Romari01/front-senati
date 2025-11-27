import { Link } from "react-router-dom";

export default function Nav() {
    return (
        <nav>
            <Link to="/home">Home</Link>
            <Link to="/producto">Producto</Link>
        </nav>
    );
}
