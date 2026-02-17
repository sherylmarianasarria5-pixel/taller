function Punto9() {
  const notificaciones = ["Mensaje nuevo", "Pedido enviado"];
  const mostrarNotificaciones = true;

  return (
    <div>
      {mostrarNotificaciones && notificaciones.length > 0 ? (
        <ul>
          {notificaciones.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      ) : (
        <p>No hay notificaciones</p>
      )}
    </div>
  );
}

export default Punto9;