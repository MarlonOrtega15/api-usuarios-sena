const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let usuarios = [
  { id: 1, nombre: 'Andrés', correo: 'andres@email.com' },
  { id: 2, nombre: 'María', correo: 'maria@email.com' }
];

// Ruta principal
app.get('/', (req, res) => {
  res.send('API funcionando correctamente 🚀');
});

// Obtener usuarios
app.get('/api/usuarios', (req, res) => {
  res.json(usuarios);
});

// Crear usuario
app.post('/api/usuarios', (req, res) => {
  const { nombre, correo } = req.body;

  if (!nombre || !correo) {
    return res.status(400).json({
      mensaje: 'Nombre y correo son obligatorios'
    });
  }

  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre,
    correo
  };

  usuarios.push(nuevoUsuario);

  res.status(201).json({
    mensaje: 'Usuario creado correctamente',
    usuario: nuevoUsuario
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});