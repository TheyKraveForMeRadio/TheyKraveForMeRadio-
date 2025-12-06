
const { createClient } = require('@supabase/supabase-js');
exports.handler = async function(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabase = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
    const { data, error } = await supabase.from('purchases').insert([{
      price_id: body.priceId,
      checkout_session: body.sessionId || null,
      metadata: body.metadata || null,
      created_at: new Date().toISOString()
    }]);
    if(error) return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
    return { statusCode: 200, body: JSON.stringify({ ok: true, data }) };
  } catch(err){
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
