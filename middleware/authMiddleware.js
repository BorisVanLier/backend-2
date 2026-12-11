import { supabase, supabaseAdmin } from '../config/database.js';

// Comprobar autenticación
export async function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return res.status(401).json({ error: 'Token inválido' });
  }

  req.user = data.user;
  next();
}

// Comprobar que sea administrador
export async function requireAdmin(req, res, next) {
  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('role')
    .eq('id', req.user.id)
    .single();

  console.log('ID autenticado:', req.user.id);
  console.log('Perfil encontrado:', data);
  console.log('Error:', error);

  if (error || data?.role !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }

  next();
}
