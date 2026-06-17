import { useState } from "react";
import Pantalla from './components/Pantalla';
import Boton from './components/Boton';
import './App.css';

export default function App() {
  const [valor, setValor] = useState("");
  const manejarClick = (texto) => {
    if (texto === "AC") {
      setValor("");
    }
    else if (texto === "<-") {
      setValor(valor.slice(0, -1));
    }
    else if (texto === "=") {
      try {
        const resultado = eval(valor);
        setValor(String(Number(resultado.toFixed(4))));
      } catch (error) {
        setValor("Error");
      }
    }
    else if (texto === "+/-") {
      if (valor) {
        setValor(String(Number(valor) * -1));
      }
    }
    else {
      setValor(valor + texto);
    }
  };

  const botones = [
    "AC", "<-", "+/-", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "=",
  ];

  return (
    <div className="contenedor-principal">
      <div className="calculadora">
        <Pantalla valor={valor}/>
        <div className="grid-botones">
          {botones.map((b) => (
            <Boton
            key={b}
            texto={b}
            alPresionar={manejarClick}
            clase={["+", "-", "*", "/", "="].includes(b) ? "operador" : b === "AC" || b === "<-" ? "accion":""}
            />
          ))}
        </div>
      </div>
    </div>
  );
}