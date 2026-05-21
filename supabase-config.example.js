// Copiá este archivo como supabase-config.js y completá los valores.
// supabase-config.js está en .gitignore — NO se sube al repo.
// Sí subilo manualmente a Hostinger junto con el resto de los archivos.

const SUPABASE_URL = 'https://TU-PROJECT-ID.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_TU-CLAVE-AQUI';
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
