export default function Vacio({ texto, especie = 'otro' }) {
  return (
    <div className="vacio">
      <img src={`/img/${especie}.svg`} alt="" />
      <p>{texto}</p>
    </div>
  );
}
