// import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import { Note } from './Note.js';
import { getAllNotes } from './services/notes/getAllNotes.js';
import { createNote } from './services/notes/createNote.js';

// En este caso notes debe ser un array para renderizar mediante el método map

// const notes = [];

function App() {

  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [loading, setLoading] = useState(false);

  // if (typeof notes === "undefined" || notes.length === 0) {
  //   return "No tenemos notas que mostrar"
  // };

  // React no espera al fetch, va a renderizar lo que pueda cuánto antes
  // Los efectos se ejecutan cuándo ha ocurrido el renderizado

  useEffect(() => {
    console.log('useEffect');
    setLoading(true)
    getAllNotes()
      .then((notes) => {
        setNotes(notes);
        setLoading(false);
      });

  }, []);

  const handleChange = (event) => {
    setNewNote(event.target.value)
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log('crear nota');
    const noteToAddToState = {
      title: newNote,
      body: newNote,
      userId: 1
    };

    createNote(noteToAddToState)
      .then((newNote) => {
        // Usar función asegura que estamos manejando el ultimo estado de Notes
        setNotes((prevNotes) => prevNotes.concat(newNote));
      })
      .catch((error) => {
        console.error(error)
      });


    console.log(noteToAddToState)

    setNewNote("");
  };

  console.log('render');

  return (
    <div>
      <h1>Notes</h1>
      {loading ? "Cargando..." : ""}
      <ol>
        {
          notes
            .map((note) => {
              // Cuando devolvemos un componente usando map, se pasa una prop key donde debe tener un identificador único, evitar usar math.random, index
              return (
                <Note key={note.id} {...note}></Note>
              )
              // No es tan recomendable usar el spread {...note} cuando pasamos las props a un componente, debemos tener el control de las props que pasamos
            })
        }
      </ol>

      {/* Por defecto el último button de un form es de type submit */}
      <form onSubmit={handleSubmit}>
        <input type='text' onChange={handleChange} value={newNote}></input>
        <button>Crear nota</button>
      </form>
    </div>
  );
}

export default App;
