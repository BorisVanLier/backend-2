import express from 'express';
import postsRouter from './posts.js';

const app = express();

app.use(express.json());


app.use((req, res, next) => {
  console.log(`📦 Middleware → ${req.method} ${req.url}`);
  next();
});

app.use('/posts', postsRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
