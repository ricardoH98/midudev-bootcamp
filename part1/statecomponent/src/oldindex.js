import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import { useState } from 'react';

// A este componente le llega nuevamente el props.number cuando se rerenderiza App las veces que sean necesarias.
const Counter = ({ number }) => {
  console.log('Counter render');
  return <h1>{number}</h1>
};

// Se rendereiza un componente cada vez que se actualiza su estado o cuando le llegan props nuevas
const App = (props) => {
  // Desestructuración
  const [contadorValue, updateContador] = useState(5)

  // useState es un hook, y no puede ir dentro de condicionales ni en loops

  /*
  const contador = useState(5) // Devuielve un array con dos elementos
  const contadorValue = contador[0] // Valor del contador
  const updateContador = contador[1] // Método para manipular el contador
  */

  console.log('render');

  const handleClick = (delta) => {

    updateContador(contadorValue + delta);

  };

  const handleClickReset = () => {
    updateContador(0);
  };

  const isEven = contadorValue % 2 === 0;

  return (
    <div>
      <p>El valor del contador es:</p>
      <Counter number={contadorValue}></Counter>
      {/* <button onClick={() => {


        // Otra manera de actualizar el estado del componente
        // updateContador(prevContador => {
        //   return prevContador + 1
        // })
      }}>
        Incrementar
      </button> */}

      {/* Actualizamos una parte del componente App, sin necesidad de usar un nuevo estado*/}
      <p>{isEven ? "Es par" : "Es impar"}</p>
      <button onClick={() => handleClick(1)}> {/* La función debe ir sin los paréntesis para que no se autoejecute*/}
        Incrementar
      </button>

      <button onClick={() => handleClick(-1)}> {/* La función debe ir sin los paréntesis para que no se autoejecute*/}
        Decrementar
      </button>

      <button onClick={handleClickReset}> {/* La función debe ir sin los paréntesis para que no se autoejecute*/}
        Reset
      </button>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
