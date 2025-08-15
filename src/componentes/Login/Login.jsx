import React from 'react'
import Input from '../inputs/input'
import Boton from '../boton/Boton'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
    const [formData, setFormData] = useState({
        correo: "",
        contraseña: "",
    });

    //manejo de errores de contraseña
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const usuarioRegistrado = JSON.parse(localStorage.getItem("usuario"));
        
        if (!usuarioRegistrado) {
            setError("No hay ningún usuario registrado.");
            return;
        }

        if (formData.correo !== usuarioRegistrado.correo || formData.contraseña !== usuarioRegistrado.contraseña) {
            setError("Correo o contraseña incorrectos. Por favor, verifica.");
            return
        }
            
            setError("");
            // Aquí puedes manejar el envío del formulario
            console.log("datos del formulario:", formData);
            alert("Inicio de sesión exitoso");

            navigate("/welcome", { state: { correo: formData.correo } });
        }
        return (
            <section className='register'>
                <form onSubmit={handleSubmit}>
                    <h3>Inicio de Sesión</h3>
                    <Input
                        placeholder="Escribe tu Email"
                        type="email"
                        required
                        name="correo"
                        onChange={handleChange}

                    />
                    <Input
                        placeholder="Escribe tu Contraseña"
                        type="password"
                        required
                        name="contraseña"
                        onChange={handleChange}
                    />
                    {error && <p className="error-mensaje">{error}</p>}
                    <Boton type="submit">Iniciar Sesión</Boton>
                     <p>¿No tienes cuenta? <Link to="/">Registrate</Link></p>
                </form>
            </section>
        )
    }

    export default Login;
