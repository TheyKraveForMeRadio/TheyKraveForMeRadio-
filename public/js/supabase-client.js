
// Supabase client - initialized on the client using public env vars
// Requires <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js"></script> in pages that use it
window.tkfm = window.tkfm || {};
(function(){
  const url = window.SUPABASE_URL || window.location.origin + '/.env-not-set';
  const anon = window.SUPABASE_ANON_KEY || null;
  try {
    if (typeof supabase === 'undefined' && window.supabase === undefined && window.createClient) {
      // some pages might already include; do nothing
    }
    // create a helper to get the client on demand using global env placeholders from HTML
    window.tkfm.getSupabase = function() {
      const supabaseJs = window.supabase || (window.createClient ? window : null);
      if(window._tkfm_supabase_client) return window._tkfm_supabase_client;
      if(window.supabase) {
        window._tkfm_supabase_client = window.supabase.createClient(url, anon);
      } else if (window.createClient) {
        window._tkfm_supabase_client = window.createClient(url, anon);
      } else {
        console.warn('Supabase JS not loaded; include CDN script in your page.');
      }
      return window._tkfm_supabase_client;
    }
  } catch(e){ console.warn('supabase client init error', e) }
})();
