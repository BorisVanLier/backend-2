import express from 'express';
import usersRouter from './routes/usersRoutes.js';
import postsRouter from './routes/postsRoutes.js';

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`📦 ${req.method} ${req.url}`);
  next();
});

app.use('/posts', postsRouter);
app.use('/users', usersRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});