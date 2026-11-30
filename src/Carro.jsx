function Carro(props) {
  return (
    <div className="tarjeta">
      <img src={props.foto} alt={props.nombre} />
      <h3>{props.nombre}</h3>
      <p className="tipo">{props.tipo}</p>
      <p>{props.info}</p>
    </div>
  )
}

export default Carro
