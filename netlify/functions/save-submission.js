
const { createClient } = require('@supabase/supabase-js');
exports.handler = async function(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || process.env.SUPABASE_API_URL;
    const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if(!SERVICE_KEY) return { statusCode: 500, body: JSON.stringify({ error: 'service key not set' }) };
    const supabase = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
    const { data, error } = await supabase.from('artist_submissions').insert([{
      name: body.name,
      bio: body.bio,
      image_path: body.imagePath || null,
      created_at: new Date().toISOString()
    }]);
    if(error) return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
    return { statusCode: 200, body: JSON.stringify({ ok: true, data }) };
  } catch(err){
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
