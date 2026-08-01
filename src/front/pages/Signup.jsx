import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Signup = () => {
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
                `${import.meta.env.VITE_BACKEND_URL}/api/signup`,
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
                setMessage(data.message || "No se pudo crear la cuenta");
                return;
            }

            navigate("/login");
        } catch (error) {
            setMessage("No se pudo conectar con el servidor");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container py-5">
            <div className="col-12 col-md-6 mx-auto">
                <h1>Crear cuenta</h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="signup-email" className="form-label">
                            Correo
                        </label>

                        <input
                            id="signup-email"
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="signup-password" className="form-label">
                            Contraseña
                        </label>

                        <input
                            id="signup-password"
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            minLength="8"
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
                        {loading ? "Creando..." : "Registrarme"}
                    </button>
                </form>

                <p className="mt-3">
                    ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
                </p>
            </div>
        </main>
    );
};