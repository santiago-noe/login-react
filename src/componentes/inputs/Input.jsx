import React from 'react'
import './input.css'

const Input = ({ placeholder, type, required, name, onChange }) => {

  const placeholderModificado = `${placeholder}...`
  return (
    <div className='inputs'>
      <label htmlFor=""></label>
      <input
        placeholder={placeholderModificado}
        type={type || "text"} 
        required= {required}
        name={name}
        onChange={onChange}
      />
    </div>
  )
}

export default Input
