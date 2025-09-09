import React from 'react';

/* 
props siempre estará accesible para un componente.
props SIEMPRE SERÁ UN OBJETO.
si no hay props (no le pasamos ningun dato al componente), será un objeto vacío.
*/

function ProductCard ({nombre, precio}) {

    return (
        <div>
            <h2>{nombre}</h2>
            <span>El precio de mi producto es ${precio - (precio * 0.21)}</span>
        </div>
    )
}


export default ProductCard;