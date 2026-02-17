function Punto3() {
  function mensajeEstado(activo) {
    return activo ? <span>Activo</span> : <span>Inactivo</span>;
  }

  return <p>Estado: {mensajeEstado(true)}</p>;
}

export default Punto3;