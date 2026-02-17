function Perfil({ nombre, edad, ciudad }) {
  return (
    <div>
      <p>Nombre: {nombre}</p>
      <p>Edad: {edad}</p>
      <p>Ciudad: {ciudad || "Ciudad no registrada"}</p>
    </div>
  );
}

export default Perfil;