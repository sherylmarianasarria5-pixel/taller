function TarjetaUsuario({ id, nombre, edad, activo, puedeVer }) {
  return (
    <div>
      <p>ID: {id}</p>
      <p>Nombre: {nombre || "Nombre no registrado"}</p>
      <p>Edad: {edad}</p>
      <p>Estado: {activo ? "Activo" : "Inactivo"}</p>

      {puedeVer && <button>Ver detalle</button>}
    </div>
  );
}

export default TarjetaUsuario;
