import TarjetaUsuario from "./TarjetaUsuario";

function Punto10() {
  const usuarios = [
    { id: 1, nombre: "Ana", edad: 20, activo: true },
    { id: 2, nombre: "", edad: 17, activo: true },
    { id: 3, nombre: "Luis", edad: 25, activo: false }
  ];

  function puedeVerDetalle(usuario) {
    return usuario.activo && usuario.edad >= 18;
  }

  return (
    <div>
      {usuarios.map((u) => (
        <TarjetaUsuario
          key={u.id}
          {...u}
          puedeVer={puedeVerDetalle(u)}
        />
      ))}
    </div>
  );
}

export default Punto10;