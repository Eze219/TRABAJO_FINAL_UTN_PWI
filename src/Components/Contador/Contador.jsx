import React, {useState} from "react"

const Contador = () => {
    
  //ESTADOS
  //React nos ofrece una forma de crear estados, que al actualizarlos recarguen el componente
  //Para crear estados react nos ofrece la función useState
  //useState recibe el valor inicial del estado como parámetro
  //useState retorna un array con dos valores
  //1. El valor del estado
  //2. Una función de actualización del estado
  //EL SUPERPODER DEL ESTADO ES QUE AL ACTUALIZARSE RECARGA MI COMPONENTE
  // REGLAS:
  //El valor del estado es INMUTABLE, osea la variable del valor del estado JAMÁS deberás actualiarla.
  //La funcion de actualizacion deberiamos llamarla como set + nombre_estado

  const [contador, setContador]= useState(0)


  const incrementar = () => {
    setContador(contador + 1)
  }
  const decrementar = () => {
    setContador (contador - 1)
  }
  console.log('Me cargue')
    
    return (
        <div>
            <button onClick={decrementar}>-</button>
            <span>{contador}</span>
            <button onClick={incrementar}>+</button>
        </div>
    )
}

export default Contador