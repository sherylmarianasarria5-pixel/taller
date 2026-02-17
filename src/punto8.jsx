function Punto8() {
  const logueado = true;
  const rol = "admin"; // admin o user

  return (
    <p>
      {!logueado
        ? "Inicie sesión"
        : rol === "admin"
        ? "Panel Admin"
        : "Panel Usuario"}
    </p>
  );
}

export default Punto8;
