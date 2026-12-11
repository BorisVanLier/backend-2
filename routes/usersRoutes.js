
import express from 'express';

import {
  login,
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser
} from '../controllers/usersController.js';

import {
  authenticateToken,
  requireAdmin
} from '../middleware/authMiddleware.js';

const router = express.Router();

// LOGIN
router.post('/login', login);

// OBTENER TODOS LOS USUARIOS
router.get('/', authenticateToken, requireAdmin, getUsers);

// OBTENER UN USUARIO
router.get('/:id', authenticateToken, requireAdmin, getUser);

// CREAR USUARIO
router.post('/', authenticateToken, requireAdmin, createUser);

// MODIFICAR USUARIO
router.put('/:id', authenticateToken, requireAdmin, updateUser);

// ELIMINAR USUARIO
router.delete('/:id', authenticateToken, requireAdmin, deleteUser);

export default router;
