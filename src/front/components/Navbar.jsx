import { Link, useLocation, useNavigate } from "react-router-dom";

export const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const token = sessionStorage.getItem("token");

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg bg-light">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    Autenticación JWT
                </Link>

                <div className="d-flex gap-2">
                    {token ? (
                        <>
                            <Link
                                className="btn btn-outline-primary"
                                to="/private"
                            >
                                Área privada
                            </Link>

                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={handleLogout}
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                className="btn btn-outline-primary"
                                to="/login"
                            >
                                Iniciar sesión
                            </Link>

                            <Link
                                className="btn btn-primary"
                                to="/signup"
                            >
                                Registrarse
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};