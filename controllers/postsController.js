
import { supabaseAdmin } from '../config/database.js';

// OBTENER TODOS LOS POSTS
export async function getPosts(req, res) {
  const { data, error } = await supabaseAdmin
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
}

// OBTENER UN POST
export async function getPost(req, res) {
  const { data, error } = await supabaseAdmin
    .from('posts')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) {
    return res.status(404).json({ error: 'Post no encontrado' });
  }

  res.json(data);
}

// CREAR UN POST
export async function createPost(req, res) {
  const { title, img, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      error: 'El título y el contenido son obligatorios'
    });
  }

  const { data, error } = await supabaseAdmin
    .from('posts')
    .insert({ title, img, content })
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json(data);
}

// MODIFICAR UN POST
export async function updatePost(req, res) {
  const { title, img, content } = req.body;

  if (!title && img === undefined && !content) {
    return res.status(400).json({
      error: 'No hay datos para modificar'
    });
  }

  const updates = {};

  if (title !== undefined) updates.title = title;
  if (img !== undefined) updates.img = img;
  if (content !== undefined) updates.content = content;

  const { data, error } = await supabaseAdmin
    .from('posts')
    .update(updates)
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json(data);
}

// ELIMINAR UN POST
export async function deletePost(req, res) {
  const { data, error } = await supabaseAdmin
    .from('posts')
    .delete()
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({ message: 'Post eliminado correctamente' });
}
