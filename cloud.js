/* Tabti Psy Wellness — couche « cloud » : comptes, exercices, notifications.
   • Mode « live » : Supabase (Auth + Postgres + RLS + Realtime), activé quand
     SITE.cloud.supabaseUrl et SITE.cloud.supabaseKey sont remplis ET joignables.
   • Mode « local » (aperçu claude.ai, hors connexion, ou clés vides) : même interface,
     données dans CE navigateur uniquement, clairement signalé à l'écran.
   Aucune donnée clinique n'est jamais écrite dans la console ni envoyée aux webhooks. */
(function () {
  'use strict';
  const S = window.SITE || {}, C = S.cloud || {};
  const LIVE = !C.deviceOnly && !!(C.supabaseUrl && C.supabaseKey);
  const api = {}; window.TWC = api;
  api.deviceOnly = !!C.deviceOnly; api.accountsOnly = !!C.accountsOnly;
  api.mode = 'local'; api.offline = false;

  /* ───────── Supabase ───────── */
  function live() {
    let sb = null;
    const ready = new Promise((res, rej) => {
      if (window.supabase && window.supabase.createClient) return res();
      const s = document.createElement('script');
      s.src = 'vendor/supabase.js';
      s.onload = res; s.onerror = () => rej(new Error('تعذّر الاتصال بالخادم'));
      document.head.appendChild(s);
    }).then(() => { sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }); });
    const ok = r => { if (r.error) throw new Error(msg(r.error.message)); return r.data; };
    const q = fn => ready.then(fn);
    let prof = null;
    const A = {
      ready,
      _sb: () => sb,
      me: () => q(async () => {
        const { data } = await sb.auth.getSession(); const u = data.session && data.session.user; if (!u) return (prof = null);
        const r = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle(); const p = r.data || {};
        return (prof = { id: u.id, email: u.email, full_name: p.full_name || '', kind: p.kind || 'browser', role: p.role || 'user', phone: p.phone || '', age_group: p.age_group || '', created_at: p.created_at });
      }),
      signUp: o => q(() => sb.auth.signUp({ email: o.email, password: o.pw, options: { emailRedirectTo: location.origin + location.pathname + '#account', data: { full_name: o.full_name, kind: o.kind, phone: o.phone || '', age_group: o.age_group || '', consent: !!o.consent } } }).then(ok).then(d => ({ needsConfirm: !d.session }))),
      signIn: (e, p) => q(() => sb.auth.signInWithPassword({ email: e, password: p }).then(ok)),
      signOut: () => q(() => sb.auth.signOut()),
      resetPassword: e => q(() => sb.auth.resetPasswordForEmail(e, { redirectTo: location.origin + location.pathname + '#account' }).then(ok)),
      updatePassword: p => q(() => sb.auth.updateUser({ password: p }).then(ok)),
      updateProfile: patch => q(() => sb.from('profiles').update(patch).eq('id', prof.id).then(ok)),
      onAuth: cb => ready.then(() => sb.auth.onAuthStateChange(ev => cb(ev))),
      touchSeen: () => q(() => sb.rpc('touch_seen')).catch(() => {}),
      entries: () => q(() => sb.from('exercise_entries').select('*').eq('user_id', prof.id).order('updated_at', { ascending: false }).then(ok)),
      entry: id => q(() => sb.from('exercise_entries').select('*').eq('id', id).maybeSingle().then(ok)),
      insert: row => q(() => sb.from('exercise_entries').insert(row).select().single().then(ok)),
      update: (id, patch) => q(() => sb.from('exercise_entries').update(patch).eq('id', id).select().single().then(ok)),
      remove: id => q(() => sb.from('exercise_entries').delete().eq('id', id).then(ok)),
      /* thérapeute */
      users: () => q(() => sb.rpc('therapist_users').then(ok)),
      userEntries: uid => q(() => sb.from('exercise_entries').select('*').eq('user_id', uid).order('submitted_at', { ascending: false }).then(ok)),
      inbox: () => q(() => sb.from('exercise_entries').select('*').neq('status', 'draft').order('submitted_at', { ascending: false }).limit(300).then(ok)),
      review: (id, note) => q(() => sb.from('exercise_entries').update({ status: 'reviewed', therapist_note: note || null }).eq('id', id).select().single().then(ok)),
      note: (id, note) => q(() => sb.from('exercise_entries').update({ therapist_note: note || null }).eq('id', id).select().single().then(ok)),
      setKind: (uid, kind) => q(() => sb.rpc('set_user_kind', { p_user: uid, p_kind: kind }).then(ok)),
      notifications: () => q(() => sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(100).then(ok)),
      markRead: ids => q(() => { let x = sb.from('notifications').update({ read_at: new Date().toISOString() }).is('read_at', null); if (ids !== 'all') x = x.in('id', ids); return x.then(ok); }),
      /* dossier client / plan stratégique / recommandations */
      intake: uid => q(() => sb.from('client_intake').select('*').eq('user_id', uid || prof.id).maybeSingle().then(ok)),
      saveIntake: info => q(() => sb.from('client_intake').upsert({ user_id: prof.id, info }, { onConflict: 'user_id' }).select().single().then(ok)),
      tracks: uid => q(() => sb.from('client_tracks').select('*').eq('user_id', uid || prof.id).order('modality').then(ok)),
      saveTrack: (t, uid) => q(() => { const r = { user_id: uid || prof.id }; ['modality', 'title', 'current_level', 'target_level', 'goals', 'milestones', 'next_step'].forEach(k => { if (k in t) r[k] = t[k]; }); return sb.from('client_tracks').upsert(r, { onConflict: 'user_id,modality' }).select().single().then(ok); }),
      removeTrack: id => q(() => sb.from('client_tracks').delete().eq('id', id).then(ok)),
      plan: uid => q(() => sb.from('client_plans').select('*').eq('user_id', uid || prof.id).maybeSingle().then(ok)),
      savePlan: (uid, p) => q(() => sb.from('client_plans').upsert({ user_id: uid, needs: p.needs, goals: p.goals, message: p.message, recommended: p.recommended, avoid: p.avoid }, { onConflict: 'user_id' }).select().single().then(ok)),
      privateNote: uid => q(() => sb.from('client_private').select('*').eq('user_id', uid).maybeSingle().then(ok)),
      savePrivate: (uid, notes) => q(() => sb.from('client_private').upsert({ user_id: uid, notes }, { onConflict: 'user_id' }).then(ok)),
      activity: uid => q(() => sb.rpc('client_activity', { p_user: uid }).then(ok)),
      subscribe: cb => { let ch = null; ready.then(() => { ch = sb.channel('tw-notif').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, p => cb(p.new)).subscribe(); }); return () => { if (ch) sb.removeChannel(ch); }; }
    };
    return A;
  }
  const msg = m => /Invalid login/i.test(m) ? 'البريد أو كلمة المرور غير صحيحة' : /already registered/i.test(m) ? 'هذا البريد مسجّل مسبقاً' : /Email not confirmed/i.test(m) ? 'أكّد بريدك الإلكتروني أولاً (الرابط المرسل إليك)' : /Password should/i.test(m) ? 'كلمة المرور ضعيفة: 8 أحرف على الأقل' : /rate limit/i.test(m) ? 'محاولات كثيرة، أعد المحاولة بعد قليل' : m;

  /* ───────── Local (aperçu / hors connexion) ───────── */
  function local() {
    const K = 'twc1:';
    const get = k => { try { return JSON.parse(localStorage.getItem(K + k)); } catch (e) { return null; } };
    const set = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) { throw new Error('ذاكرة الجهاز ممتلئة'); } };
    const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id' + Date.now() + Math.random().toString(16).slice(2));
    const now = () => new Date().toISOString();
    const users = () => get('users') || [];
    const me = () => { const s = get('session'); return s ? users().find(u => u.id === s) || null : null; };
    const isT = () => (me() || {}).role === 'therapist';
    const rows = () => get('entries') || [];
    const notify = (kind, user_id, title, entry_id) => { const n = get('notif') || []; n.unshift({ id: Date.now() + Math.random(), kind, user_id, entry_id: entry_id || null, title, created_at: now(), read_at: null }); set('notif', n.slice(0, 300)); };
    const hash = async s => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('tw:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };
    const E = m => { throw new Error(m); };
    const pub = u => u && { id: u.id, email: u.email, full_name: u.full_name, kind: u.kind, role: u.role, phone: u.phone, age_group: u.age_group, created_at: u.created_at };
    const A = {
      ready: Promise.resolve(),
      me: async () => pub(me()),
      signUp: async o => {
        const us = users(), em = String(o.email).trim().toLowerCase();
        if (us.some(u => u.email === em)) E('هذا البريد مسجّل مسبقاً'); if (String(o.pw).length < 8) E('كلمة المرور قصيرة جداً (8 أحرف على الأقل)');
        const u = { id: uid(), email: em, pw: await hash(o.pw), full_name: o.full_name || '', kind: o.kind === 'client' ? 'client' : 'browser', role: 'user', phone: o.phone || '', age_group: o.age_group || '', created_at: now(), last_seen_at: now() };
        us.push(u); set('users', us); set('session', u.id);
        if (u.role === 'user') notify('new_user', u.id, (u.kind === 'client' ? 'مراجع جديد: ' : 'متصفّح جديد: ') + (u.full_name || u.email));
        return { needsConfirm: false };
      },
      signIn: async (e, p) => { const u = users().find(x => x.email === String(e).trim().toLowerCase()); if (!u || u.pw !== await hash(p)) E('البريد أو كلمة المرور غير صحيحة'); set('session', u.id); },
      signOut: async () => set('session', null),
      resetPassword: async () => E('في وضع المعاينة لا يوجد بريد: أنشئ حساباً جديداً'),
      updatePassword: async () => {},
      updateProfile: async patch => { const us = users(), u = us.find(x => x.id === (me() || {}).id); if (!u) E('سجّل الدخول'); ['full_name', 'phone', 'age_group'].forEach(k => { if (k in patch) u[k] = patch[k]; }); set('users', us); },
      onAuth: () => {},
      touchSeen: async () => { const us = users(), u = us.find(x => x.id === (me() || {}).id); if (u) { u.last_seen_at = now(); set('users', us); } },
      entries: async () => rows().filter(r => r.user_id === (me() || {}).id).sort((a, b) => a.updated_at < b.updated_at ? 1 : -1),
      entry: async id => { const r = rows().find(x => x.id === id); return r && (r.user_id === (me() || {}).id || (isT() && r.status !== 'draft')) ? r : null; },
      insert: async row => {
        const m = me(); if (!m) E('سجّل الدخول'); const st = row.status === 'submitted' ? 'submitted' : 'draft';
        const r = { id: uid(), user_id: m.id, exercise_key: row.exercise_key, module: row.module, title: row.title || '', data: row.data || {}, status: st, therapist_note: null, created_at: now(), updated_at: now(), submitted_at: st === 'submitted' ? now() : null, reviewed_at: null };
        const all = rows(); all.push(r); set('entries', all);
        if (st === 'submitted') notify('submission', m.id, (m.full_name || 'مستخدم') + ' أرسل: ' + r.title, r.id);
        return r;
      },
      update: async (id, patch) => {
        const m = me(), all = rows(), r = all.find(x => x.id === id); if (!r || r.user_id !== m.id) E('غير مسموح');
        if (r.status !== 'draft') E('هذا التمرين أُرسل ولا يمكن تعديله');
        if ('data' in patch) r.data = patch.data; if ('title' in patch) r.title = patch.title;
        if (patch.status === 'submitted') { r.status = 'submitted'; r.submitted_at = now(); notify('submission', m.id, (m.full_name || 'مستخدم') + ' أرسل: ' + r.title, r.id); }
        r.updated_at = now(); set('entries', all); return r;
      },
      remove: async id => { const m = me(); set('entries', rows().filter(r => !(r.id === id && r.user_id === m.id))); },
      users: async () => { if (!isT()) return []; const all = rows(); return users().filter(u => u.role === 'user').map(u => { const mine = all.filter(r => r.user_id === u.id); return Object.assign(pub(u), { last_seen_at: u.last_seen_at, drafts: mine.filter(r => r.status === 'draft').length, submitted: mine.filter(r => r.status === 'submitted').length, reviewed: mine.filter(r => r.status === 'reviewed').length, last_activity: mine.map(r => r.updated_at).sort().pop() || null }); }).sort((a, b) => a.created_at < b.created_at ? 1 : -1); },
      userEntries: async u => isT() ? rows().filter(r => r.user_id === u && r.status !== 'draft') : [],
      inbox: async () => isT() ? rows().filter(r => r.status !== 'draft').sort((a, b) => a.submitted_at < b.submitted_at ? 1 : -1) : [],
      review: async (id, note) => { if (!isT()) E('غير مسموح'); const all = rows(), r = all.find(x => x.id === id); if (r.status !== 'submitted') E('غير مسموح'); r.status = 'reviewed'; r.reviewed_at = now(); r.therapist_note = note || null; set('entries', all); return r; },
      note: async (id, note) => { if (!isT()) E('غير مسموح'); const all = rows(), r = all.find(x => x.id === id); r.therapist_note = note || null; set('entries', all); return r; },
      setKind: async (u, k) => { if (!isT()) E('غير مسموح'); const us = users(), x = us.find(z => z.id === u); x.kind = k; set('users', us); },
      notifications: async () => isT() ? (get('notif') || []).slice(0, 100) : [],
      markRead: async ids => { const n = get('notif') || []; n.forEach(x => { if (!x.read_at && (ids === 'all' || ids.includes(x.id))) x.read_at = now(); }); set('notif', n); },
      intake: async uid => { const m = me(); uid = uid || (m && m.id); if (!m || (uid !== m.id && !isT())) return null; return (get('intake') || {})[uid] || null; },
      saveIntake: async info => { const m = me(); if (!m) E('سجّل الدخول'); const x = get('intake') || {}; x[m.id] = { user_id: m.id, info, updated_at: now() }; set('intake', x); return x[m.id]; },
      tracks: async uid => { const m = me(); uid = uid || (m && m.id); if (!m || (uid !== m.id && !isT())) return []; return (get('tracks') || []).filter(t => t.user_id === uid); },
      saveTrack: async (t, u) => { const m = me(); u = isT() && u ? u : m.id; const all = get('tracks') || []; let r = all.find(x => x.user_id === u && x.modality === t.modality); if (!r) { r = { id: uid(), user_id: u, modality: t.modality }; all.push(r); } ['title', 'current_level', 'target_level', 'goals', 'milestones', 'next_step'].forEach(k => { if (k in t) r[k] = t[k]; }); r.updated_at = now(); r.updated_by = m.id; set('tracks', all); return r; },
      removeTrack: async id => { const m = me(); set('tracks', (get('tracks') || []).filter(t => !(t.id === id && (t.user_id === m.id || isT())))); },
      plan: async u => { const m = me(); u = u || (m && m.id); if (!m || (u !== m.id && !isT())) return null; return (get('plans') || {})[u] || null; },
      savePlan: async (u, p) => { if (!isT()) E('غير مسموح'); const x = get('plans') || {}; x[u] = Object.assign({ user_id: u }, p, { updated_at: now() }); set('plans', x); return x[u]; },
      privateNote: async u => isT() ? (get('private') || {})[u] || null : null,
      savePrivate: async (u, notes) => { if (!isT()) E('غير مسموح'); const x = get('private') || {}; x[u] = { user_id: u, notes, updated_at: now() }; set('private', x); },
      activity: async u => isT() ? rows().filter(r => r.user_id === u).map(r => ({ id: r.id, exercise_key: r.exercise_key, module: r.module, title: r.title, status: r.status, filled: Object.keys(r.data || {}).length, created_at: r.created_at, updated_at: r.updated_at })).sort((a, b) => a.updated_at < b.updated_at ? 1 : -1) : [],
      subscribe: cb => { const f = e => { if (e.key === K + 'notif') { const n = (get('notif') || [])[0]; if (n) cb(n); } }; addEventListener('storage', f); return () => removeEventListener('storage', f); }
    };
    return A;
  }

  /* ───────── hybrid (accountsOnly): accounts and usage on the server, answers on this device ───────── */
  function hybrid() {
    const S1 = live(), L = local(), ok = r => { if (r.error) throw new Error(msg(r.error.message)); return r.data; };
    const mirror = u => { try { const K = 'twc1:', us = (JSON.parse(localStorage.getItem(K + 'users')) || []).filter(x => u ? x.id !== u.id : true); if (u) us.push(Object.assign({}, u, { last_seen_at: new Date().toISOString() })); localStorage.setItem(K + 'users', JSON.stringify(us)); localStorage.setItem(K + 'session', JSON.stringify(u ? u.id : null)); } catch (e) { } };
    const H = Object.assign({}, L, { _sb: S1._sb });
    ['ready', 'signUp', 'signIn', 'resetPassword', 'updatePassword', 'updateProfile', 'onAuth', 'touchSeen', 'users', 'setKind', 'notifications', 'markRead', 'subscribe'].forEach(k => { H[k] = S1[k]; });
    H.me = async () => { const u = await S1.me(); mirror(u); return u; };
    H.signOut = async () => { await S1.signOut(); mirror(null); };
    H.logDoc = (doc, action) => S1.ready.then(() => S1._sb().rpc('log_doc', { p_doc: doc, p_action: action }).then(ok));
    H.trackView = (s, page) => S1.ready.then(() => S1._sb().rpc('track_view', { p_session: s, p_page: page }).then(ok));
    H.stats = days => S1.ready.then(() => S1._sb().rpc('site_stats', { p_days: days }).then(ok));
    H.deleteAccount = async () => { await S1.ready; await S1._sb().rpc('delete_my_account').then(ok); await S1._sb().auth.signOut({ scope: 'local' }); mirror(null); };
    return H;
  }

  /* Choix du mode : on vérifie que le serveur répond (l'aperçu claude.ai bloque les connexions externes) */
  function probe() {
    if (!LIVE) return Promise.resolve(false);
    return new Promise(res => {
      const t = setTimeout(() => res(false), 6000);
      try { fetch(C.supabaseUrl + '/auth/v1/health', { headers: { apikey: C.supabaseKey } }).then(r => { clearTimeout(t); res(r.status < 500); }, () => { clearTimeout(t); res(false); }); }
      catch (e) { clearTimeout(t); res(false); }
    });
  }
  let impl = null;
  api.ready = probe().then(ok => { impl = ok ? (C.accountsOnly ? hybrid() : live()) : local(); api.mode = ok ? 'live' : 'local'; api.offline = LIVE && !ok; return impl.ready; })
    .catch(() => { impl = local(); api.mode = 'local'; api.offline = true; });
  ['me', 'signUp', 'signIn', 'signOut', 'resetPassword', 'updatePassword', 'updateProfile', 'touchSeen', 'entries', 'entry', 'insert', 'update', 'remove', 'users', 'userEntries', 'inbox', 'review', 'note', 'setKind', 'notifications', 'markRead', 'intake', 'saveIntake', 'tracks', 'saveTrack', 'removeTrack', 'plan', 'savePlan', 'privateNote', 'savePrivate', 'activity', 'logDoc', 'trackView', 'stats', 'deleteAccount']
    .forEach(k => { api[k] = (...a) => api.ready.then(() => impl[k] ? impl[k](...a) : null); });
  /* the live Supabase client, shared with groups-api.js: bookings and groups are stored on the server, also in accountsOnly mode (null in local mode) */
  api.client = () => (api.mode === 'live' && impl && impl._sb) ? impl._sb() : null;
  api.onAuth = cb => api.ready.then(() => impl.onAuth(cb));
  api.subscribe = cb => { let off = null, dead = false; api.ready.then(() => { if (!dead) off = impl.subscribe(cb); }); return () => { dead = true; if (off) off(); }; };
})();
