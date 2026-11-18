import express from 'express';

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`📦 Middleware → ${req.method} ${req.url}`);
  next(); 
});

const users = [
    { id: 1, name: 'Ana' },
    { id: 2, name: 'Luis' },
    { id: 3, name: 'Carla' },
  ];

app.get('/', (req, res) => {
  res.send('Welcome to Express.js!');
});

app.get('/users', (req, res) => {
  res.json(users); 
});

// Usuario por ID (GET)

app.post('/users', (req, res) => {
  const newUser = req.body; 
  console.log('Nuevo usuario recibido:', newUser);

  newUser.id = Math.floor(Math.random() * 1000);
  users.push(newUser);
  res.status(201).json(newUser);
});

// MODIFICAR USUARIO (PUT) por id

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor Express corriendo en http://localhost:${PORT}`);
});