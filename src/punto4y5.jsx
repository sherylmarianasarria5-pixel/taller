function Punto4y5() {
  const productos = [
    { id: 1, nombre: "Laptop", precio: 2000, stock: 5 },
    { id: 2, nombre: "Mouse", precio: 50, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 100, stock: 3 }
  ];

  return (
    <div>
      <h3>Productos</h3>
      {productos.map((p) => (
        <div key={p.id}>
          <p>Nombre: {p.nombre}</p>
          <p>Precio: ${p.precio}</p>
          <p>{p.stock > 0 ? "Disponible" : "Agotado"}</p>
        </div>
      ))}
    </div>
  );
}

export default Punto4y5;