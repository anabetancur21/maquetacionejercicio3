import TercerComponente from "./TercerComponente";

const SegundoComponente = () => {
  return (
     <section className="componente-dos">
      <div className="contenedor-tarjetas">
        <TercerComponente titulo="TÍTULO" />
        <TercerComponente titulo="TÍTULO" />
        <TercerComponente titulo="TÍTULO" />
        <TercerComponente titulo="TÍTULO" />
      </div>
      <footer className="footer-dos">COMPONENTE DOS</footer>
    </section>
  )
}

export default SegundoComponente;