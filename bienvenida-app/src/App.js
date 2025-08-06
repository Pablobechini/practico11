import React, { useState } from 'react';

function App() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();

    const edadNum = parseInt(edad);

    if (isNaN(edadNum)) {
      setMensaje('Por favor, ingresa una edad válida.');
      return;
    }

    if (edadNum < 18) {
      setMensaje(`Hola ${nombre}, eres muy joven para usar esta aplicación.`);
    } else {
      setMensaje(`Bienvenido ${nombre}, gracias por usar nuestra aplicación.`);
    }
  };

  return (
    <div style={estilos.contenedor}>
      <h1>Formulario de Bienvenida</h1>
      <form onSubmit={manejarEnvio} style={estilos.formulario}>
        <input
          type="text"
          placeholder="Ingresa tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          style={estilos.input}
        />
        <input
          type="number"
          placeholder="Ingresa tu edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          required
          style={estilos.input}
        />
        <button type="submit" style={estilos.boton}>Enviar</button>
      </form>

      {mensaje && <Mensaje mensaje={mensaje} />}
    </div>
  );
}

function Mensaje({ mensaje }) {
  return (
    <div style={estilos.mensaje}>
      <p>{mensaje}</p>
    </div>
  );
}

const estilos = {
  contenedor: {
    fontFamily: 'Arial',
    textAlign: 'center',
    padding: '20px',
    maxWidth: '400px',
    margin: 'auto',
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
  },
  boton: {
    padding: '10px',
    fontSize: '16px',
    cursor: 'pointer',
  },
  mensaje: {
    marginTop: '20px',
    fontWeight: 'bold',
  },
};

export default App;

