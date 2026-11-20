import express from 'express';

const router = express.Router();

const posts = [
  {
    id: 1,
    title: 'Post 1',
    img: 'https://example.com/imagen.jpg',
    content: 'Contenido del post 1'
  },
  {
    id: 2,
    title: 'Post 2',
    img: 'https://example.com/imagen2.jpg',
    content: 'Contenido del post 2'
  }
];
// READ ALL
router.get('/', (req, res) => {
  res.json(posts);
});
// READ
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({
      error: 'Post no encontrado'
    });
  }

  res.json(post);
});

// CREATE
router.post('/', (req, res) => {
  const { title, img, content } = req.body;

  const newPost = {
    id: posts.length ? Math.max(...posts.map(p => p.id)) + 1 : 1,
    title,
    img,
    content
  };

  posts.push(newPost);

  res.status(201).json(newPost);
});

// UPDATE
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ error: 'Post no encontrado' });
  }

  post.title = req.body.title;
  post.content = req.body.content;

  res.json(post);
});

// DELETE
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Post no encontrado' });
  }

  const deletedPost = posts.splice(index, 1);

  res.json(deletedPost[0]);
});

export default router;
