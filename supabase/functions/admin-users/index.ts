// Control panel: add, edit, suspend and delete site users.
// The function checks the caller itself: a valid session whose profile role is 'therapist'. Everyone else gets 401/403.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Content-Type': 'application/json' };
const out = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: H });
const str = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  if (req.method !== 'POST') return out(405, { error: 'METHOD' });
  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false, autoRefreshToken: false } });
    const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    if (!jwt) return out(401, { error: 'AUTH_REQUIRED' });
    const { data: who, error: we } = await admin.auth.getUser(jwt);
    if (we || !who?.user) return out(401, { error: 'AUTH_REQUIRED' });
    const { data: meP } = await admin.from('profiles').select('role').eq('id', who.user.id).maybeSingle();
    if (meP?.role !== 'therapist') return out(403, { error: 'NOT_STAFF' });

    const b = await req.json().catch(() => ({}));
    const kind = b.kind === 'client' ? 'client' : 'browser';

    if (b.action === 'create') {
      const email = str(b.email, 160).toLowerCase(), full_name = str(b.full_name, 120), phone = str(b.phone, 30);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out(400, { error: 'BAD_EMAIL' });
      if (full_name.length < 2) return out(400, { error: 'NAME_REQUIRED' });
      const { data, error } = await admin.auth.admin.generateLink({ type: 'invite', email, options: { data: { full_name, phone, kind } } });
      if (error) return out(400, { error: /already|exists|registered/i.test(error.message) ? 'EMAIL_EXISTS' : 'FAILED' });
      return out(200, { id: data.user?.id, token: data.properties?.hashed_token, type: 'i' });
    }

    const id = String(b.user_id || '');
    if (!UUID.test(id)) return out(400, { error: 'BAD_USER' });
    const { data: t } = await admin.from('profiles').select('id, role').eq('id', id).maybeSingle();
    if (!t) return out(404, { error: 'NOT_FOUND' });
    if (t.role !== 'user' || id === who.user.id) return out(403, { error: 'PROTECTED' });

    if (b.action === 'link') {
      const { data: u } = await admin.auth.admin.getUserById(id);
      if (!u?.user?.email) return out(404, { error: 'NOT_FOUND' });
      const { data, error } = await admin.auth.admin.generateLink({ type: 'recovery', email: u.user.email });
      if (error) return out(400, { error: 'FAILED' });
      return out(200, { id, token: data.properties?.hashed_token, type: 'r' });
    }
    if (b.action === 'update') {
      const full_name = str(b.full_name, 120);
      if (full_name.length < 2) return out(400, { error: 'NAME_REQUIRED' });
      const { error } = await admin.from('profiles').update({ full_name, phone: str(b.phone, 30), kind }).eq('id', id);
      return error ? out(400, { error: 'FAILED' }) : out(200, { ok: true });
    }
    if (b.action === 'suspend') {
      const { error } = await admin.auth.admin.updateUserById(id, { ban_duration: b.on === true ? '876000h' : 'none' });
      return error ? out(400, { error: 'FAILED' }) : out(200, { ok: true });
    }
    if (b.action === 'delete') {
      const { error } = await admin.auth.admin.deleteUser(id);
      return error ? out(400, { error: 'FAILED' }) : out(200, { ok: true });
    }
    return out(400, { error: 'BAD_ACTION' });
  } catch (_e) {
    return out(500, { error: 'FAILED' });
  }
});
