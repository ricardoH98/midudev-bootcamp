import { useState } from "react";
import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.css";
import "./styles.css";

const WarningNotUsed = () => {
    return <h1>Todavía no se ha usado el contador</h1>
}

const ListOfClicks = ({ clicks }) => {
    return <p>{clicks.join(', ')}</p>
}

// const INITIAL_COUNTER_STATE = {
//     left: 0,
//     right: 0,
//     mensaje: "Mensaje en el estado"
// }

const App = () => {

    // Dos estados 
    // const [left, setLeft] = useState(10);
    // const [right, setRight] = useState(20);

    // Ejemplo de objetos en un estado y simplificación del manejo de dos estados en uno solo

    // El estado debe estar en el cuerpo del componente, nunca puede ir dentro de una función, lo ideal es ponerlo al principio del componente
    // const [counters, setCounters] = useState({
    //     left: 0,
    //     right: 0,
    //     mensaje: "Mensaje en el estado"
    // });

    const [clicks, setClicks] = useState([]);

    // Las props de los estados deben ser inmutables

    const handleClickLeft = () => {
        // const newCounterState = {
        //     ...counters, // Usamos el spread para mantener las propiedades del state (propiedades de counters)
        //     left: counters.left + 1, // esta propiedad se sobreescribe
        // };
        // setCounters(newCounterState);
        setClicks(prevClicks => ([...prevClicks, 'L']));
    };

    const handleClickRight = () => {
        // setCounters({
        //     ...counters,
        //     right: counters.right + 1,

        // });
        setClicks(prevClicks => ([...prevClicks, 'R']));
    };

    const handleReset = () => {
        // setCounters(INITIAL_COUNTER_STATE);
        setClicks([]);
    };

    // el método filter, devuelve un array
    const left = clicks.filter(click => click === 'L');
    const right = clicks.filter(click => click === 'R');

    return (
        <div>
            {left.length}
            <button onClick={handleClickLeft}>left</button>
            <button onClick={handleClickRight}>right</button>
            {right.length}
            {/* Las propiedades del estado clicks y mensaje se muestran en el estado inicial, si no son incluidas en las funciones handleClickLeft y handleClickRight que modifican al estado, estas propiedades desaparecerán*/}
            <p>
                <button onClick={handleReset}>reset</button>
            </p>
            <p>Clicks totales: {clicks.length}</p>
            {clicks.length === 0
                ? <WarningNotUsed></WarningNotUsed>
                : <ListOfClicks clicks={clicks}></ListOfClicks>}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);