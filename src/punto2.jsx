function Punto2() {
  function calcularEdad(anioNacimiento) {
    return 2026 - anioNacimiento;
  }

  return (
    <div>
      <p>Edad si nació en 2000: {calcularEdad(2000)}</p>
      <p>Edad si nació en 1995: {calcularEdad(1995)}</p>
      <p>Edad si nació en 2010: {calcularEdad(2010)}</p>
    </div>
  );
}

export default Punto2;