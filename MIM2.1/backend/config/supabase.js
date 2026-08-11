// config/supabase.js
// Configuration et initialisation des clients Supabase

const { createClient } = require('@supabase/supabase-js');

/**
 * Client admin Supabase avec la SERVICE_ROLE_KEY
 * Bypass le RLS — à utiliser uniquement côté serveur
 */
const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

/**
 * Crée un client Supabase authentifié avec le token JWT de l'utilisateur
 * Respecte le RLS — utile si on veut déléguer les vérifications à Supabase
 * @param {string} token - JWT access token de l'utilisateur
 */
const createUserClient = (token) => createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
  {
    global: {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  }
);

module.exports = { supabaseAdmin, createUserClient };
