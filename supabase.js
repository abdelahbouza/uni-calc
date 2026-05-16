/* ===================================================
   Supabase Integration
   يجب استبدال القيم أدناه بقيمك الحقيقية من:
   https://app.supabase.com → Settings → API
   =================================================== */

const SUPABASE_URL = 'https://smumrlbslybwdmowgtgq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNtdW1ybGJzbHlid2Rtb3dndGdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4Nzc2NDMsImV4cCI6MjA5NDQ1MzY0M30.0LofGBSsgQqEqW0txzhOzD7nIVYuJb2W1zxNVyMrWdM';

const DB_CONFIGURED = (
  SUPABASE_URL !== 'YOUR_SUPABASE_URL' &&
  SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY'
);

/* ---- helpers ---- */
async function dbFetch(endpoint, options = {}) {
  if (!DB_CONFIGURED) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': options.prefer || 'return=representation',
        ...options.headers
      },
      ...options
    });
    if (!res.ok) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch { return null; }
}

/* ---- Save a result ---- */
async function saveResult(data) {
  // data: {name, reg_num, university, program, gpa, appreciation, details_json}
  if (!DB_CONFIGURED) return;
  await dbFetch('results', {
    method: 'POST',
    body: JSON.stringify({
      student_name:  data.name || null,
      reg_number:    data.reg_num || null,
      university:    data.university || null,
      program:       data.program,
      gpa:           parseFloat(data.gpa),
      appreciation:  data.appreciation,
      details:       data.details_json,
      created_at:    new Date().toISOString()
    })
  });
}

/* ---- Get visitor count ---- */
async function getVisitorCount() {
  if (!DB_CONFIGURED) return null;
  const res = await dbFetch('visitors?select=count', {
    headers: { 'Prefer': 'count=exact' }
  });
  return res?.length ?? null;
}

/* ---- Increment visitor counter ---- */
async function incrementVisitor() {
  if (!DB_CONFIGURED) return;
  await dbFetch('visitors', {
    method: 'POST',
    body: JSON.stringify({ visited_at: new Date().toISOString() })
  });
}

/* ---- Fetch all results (admin only) ---- */
async function fetchAllResults() {
  if (!DB_CONFIGURED) return [];
  const res = await dbFetch('results?select=*&order=created_at.desc&limit=500');
  return res || [];
}

/* ---- Fetch visitor total (admin) ---- */
async function fetchVisitorTotal() {
  if (!DB_CONFIGURED) return 0;
  // use count via head
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/visitors?select=count`, {
      method: 'HEAD',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'count=exact'
      }
    });
    return parseInt(res.headers.get('content-range')?.split('/')[1] ?? '0', 10);
  } catch { return 0; }
}
