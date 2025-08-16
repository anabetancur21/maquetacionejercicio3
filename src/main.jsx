import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' 
import ReactDOM from "react-dom/client";
import PrimerComponente from './PrimerComponente'
import SegundoComponente from './SegundoComponente'
import './index.css'

const Main = () => {
  return (
    <div className="contenedor-principal">
      <PrimerComponente />
      <SegundoComponente />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Main />);
