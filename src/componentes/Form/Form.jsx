import React from 'react'
import './Form.css'
import Input from '../inputs/input'
import Boton from '../boton/Boton'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Form = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
    confirmarContraseña: ""
  });

const navigate = useNavigate();

  //manejo de errores de contraseña
  const [error, setError] = useState("");


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.contraseña !== formData.confirmarContraseña) {
      setError("Las contraseñas no coinciden. Por favor, verifica.");
      return;
    }


    setError("");

    localStorage.setItem("usuario", JSON.stringify({
      correo: formData.correo,
      contraseña: formData.contraseña
    }));

    alert("Registro Exitoso");
    navigate("/login");
  }
  return (
    <section className='register'>
      <form onSubmit={handleSubmit}>
        <h3>Registro</h3>
        <Input
          placeholder=" Escribe tu Nombre"
          type="text"
          required
          name="nombre"
          onChange={handleChange}
        />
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
        <Input
          placeholder="Confirmar Contraseña"
          type="password"
          required
          name="confirmarContraseña"
          onChange={handleChange}
        />
        {error && <p className="error-mensaje">{error}</p>}
        <Boton type="submit">Registrar</Boton>
        <p>¿Ya tienes una cuenta? <Link to="/login">Iniciar Sesión</Link></p>
      </form>
    </section>
  )
}

export default Form
