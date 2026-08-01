import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                `${import.meta.env.VITE_BACKEND_URL}/api/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "No fue posible iniciar sesión");
                return;
            }

            sessionStorage.setItem("token", data.token);
            navigate("/private");
        } catch (error) {
            console.error(error);
            setMessage("No se pudo conectar con el servidor");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container py-5">
            <div className="col-12 col-md-6 mx-auto">
                <h1>Iniciar sesión</h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="login-email" className="form-label">
                            Correo
                        </label>

                        <input
                            id="login-email"
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="login-password" className="form-label">
                            Contraseña
                        </label>

                        <input
                            id="login-password"
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>

                    {message && (
                        <div className="alert alert-danger">{message}</div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Ingresando..." : "Iniciar sesión"}
                    </button>
                </form>

                <p className="mt-3">
                    ¿No tienes cuenta? <Link to="/signup">Regístrate</Link>
                </p>
            </div>
        </main>
    );
};