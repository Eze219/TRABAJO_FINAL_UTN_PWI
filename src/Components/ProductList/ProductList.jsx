import React from 'react'
import ProductCard from '../ProductCard/ProductCard'
import ProductList from '../ProductList/ProductList.css'

const ProductList = () => {
     //Mook de datos (simulacion de un servidor)
  const productos = [
      {
        nombre: 'cuchara metalica',
        precio: 1000,
        id: 1
      },
      {
        nombre: 'cuchara plastica',
        precio: 500,
        id: 2
      },
      {
        nombre: 'cuchara de plata',
        precio: 6000,
        id: 3 
      }
    ]
    const lista_productos = productos.map (
      function(producto){
        return (
        <ProductCard 
        nombre= {producto.nombre}
        precio= {producto.precio}
      />
        )
      }
    )


    return (
        <div className='product-list'>
            {lista_productos}
        </div>
    )
}