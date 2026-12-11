
import express from 'express';

import {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost
} from '../controllers/postsController.js';

import {
  authenticateToken,
  requireAdmin
} from '../middleware/authMiddleware.js';

const router = express.Router();

// OBTENER TODOS LOS POSTS
router.get('/', getPosts);

// OBTENER UN POST
router.get('/:id', getPost);

// CREAR UN POST
router.post('/', authenticateToken, requireAdmin, createPost);

// MODIFICAR UN POST
router.put('/:id', authenticateToken, requireAdmin, updatePost);

// ELIMINAR UN POST
router.delete('/:id', authenticateToken, requireAdmin, deletePost);

export default router;
