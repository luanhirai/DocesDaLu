import { useState } from "react";
import style from "./Login.module.css";
import Cookies from "js-cookie";
import { useNavigate } from 'react-router-dom';



export default function LoginRegister() {
    const [loginData, setLoginData] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
  const navigate = useNavigate();

    function parseJwt(token) {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch (e) {
            return e;
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:5290/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginData),
            });

            if (!response.ok) {
                setError("Usuário ou senha inválidos");
                return;
            }

            const data = await response.json();
            const decoded = parseJwt(data.token);

            Cookies.set("isAdmin", decoded.isAdmin, { expires: 1 });
            localStorage.setItem("token", data.token);
            navigate('/');
        } catch (err) {
            console.error(err);
            setError("Erro ao fazer login");
        }
    };

    return (
        <div className={style.container}>
            <div className={style.card}>
                <div className={style.faceFront}>
                    <h2>Entrar como admin</h2>
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    <form onSubmit={handleLogin}>
                        <input
                            type="text"
                            placeholder="Email"
                            value={loginData.username}
                            onChange={(e) =>
                                setLoginData({ ...loginData, username: e.target.value })
                            }
                            required
                        />
                        <input
                            type="password"
                            placeholder="Senha"
                            value={loginData.password}
                            onChange={(e) =>
                                setLoginData({ ...loginData, password: e.target.value })
                            }
                            required
                        />
                        <button type="submit">Entrar</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
