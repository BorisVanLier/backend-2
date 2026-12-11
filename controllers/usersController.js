import { supabase, supabaseAdmin } from '../config/database.js';

// LOGIN
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    res.json({
      message: 'Inicio de sesión exitoso',
      user: data.user,
      access_token: data.session.access_token
    });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

// OBTENER TODOS LOS USUARIOS
export async function getUsers(req, res) {
  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('*');

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
}

// OBTENER UN USUARIO
export async function getUser(req, res) {
  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json(data);
}

// CREAR USUARIO
export async function createUser(req, res) {
  try {
    const { email, password, username, role = 'user' } = req.body;

    if (!email || !password || !username) {
      return res.status(400).json({
        error: 'Email, contraseña y username son obligatorios'
      });
    }

    if (!['admin', 'user'].includes(role)) {
      return res.status(400).json({ error: 'Rol inválido' });
    }

    const { data: userData, error: userError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true
      });

    if (userError) {
      return res.status(400).json({ error: userError.message });
    }

    const { data: profile, error: profileError } =
      await supabaseAdmin
        .from('profiles')
        .insert({
          id: userData.user.id,
          username,
          role
        })
        .select()
        .single();

    if (profileError) {
      await supabaseAdmin.auth.admin.deleteUser(userData.user.id);
      return res.status(400).json({ error: profileError.message });
    }

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
}

// MODIFICAR USUARIO
export async function updateUser(req, res) {
  const { username, role } = req.body;

  if (!username && !role) {
    return res.status(400).json({ error: 'No hay datos para modificar' });
  }

  if (role && !['admin', 'user'].includes(role)) {
    return res.status(400).json({ error: 'Rol inválido' });
  }

  const updates = {};
  if (username) updates.username = username;
  if (role) updates.role = role;

  const { data, error } = await supabaseAdmin
    .from('profiles')
    .update(updates)
    .eq('id', req.params.id)
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json(data);
}

// ELIMINAR USUARIO
export async function deleteUser(req, res) {
  if (req.params.id === req.user.id) {
    return res.status(400).json({
      error: 'No podés eliminar tu propia cuenta desde esta ruta'
    });
  }

  const { error } = await supabaseAdmin.auth.admin.deleteUser(
    req.params.id
  );

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({ message: 'Usuario eliminado correctamente' });
}
