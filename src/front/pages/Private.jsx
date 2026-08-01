import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const validateToken = async () => {
            const token = sessionStorage.getItem("token");

            if (!token) {
                navigate("/login", { replace: true });
                return;
            }

            try {
                const response = await fetch(
                    `${import.meta.env.VITE_BACKEND_URL}/api/private`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!response.ok) {
                    sessionStorage.removeItem("token");
                    navigate("/login", { replace: true });
                    return;
                }

                const data = await response.json();
                setUser(data.user);
            } catch (error) {
                console.error(error);
                sessionStorage.removeItem("token");
                navigate("/login", { replace: true });
            } finally {
                setLoading(false);
            }
        };

        validateToken();
    }, [navigate]);

    if (loading) {
        return (
            <main className="container py-5">
                <p>Validando sesión...</p>
            </main>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <main className="container py-5">
            <h1>Área privada</h1>

            <div className="alert alert-success">
                Tu sesión es válida.
            </div>

            <p>
                Bienvenida, <strong>{user.email}</strong>
            </p>
        </main>
    );
};