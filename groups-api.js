/* Tabti Psy Wellness — groups backend (Dec 2026): in-clinic and online therapy groups, shared by the website and the app.
   Same pattern as cloud.js: one interface, two implementations.
   • live  : Supabase (the client from cloud.js). Capacity, idempotency and roles are enforced on the server
             (RPCs + RLS from supabase/migrations). The browser never decides alone.
   • local : preview / offline / deviceOnly. Same rules, data in THIS browser only.
   Model: groups · group_sessions · group_requests (enrol once per group) · group_attendance (per session) · site_settings.
   Request statuses : pending_review · confirmed · waitlisted · cancelled · declined
   Session statuses : scheduled · postponed · cancelled · completed
   Only confirmed requests count toward capacity. The online access link is returned only to staff and confirmed participants. */
(function () {
  'use strict';
  const RS = ['pending_review', 'confirmed', 'waitlisted', 'cancelled', 'declined'];
  const SS = ['scheduled', 'postponed', 'cancelled', 'completed'];
  const ACTIVE = ['pending_review', 'confirmed', 'waitlisted'];
  const MSG = {
    GROUP_FULL: 'اكتملت الأماكن في هذه المجموعة.', REGISTRATION_CLOSED: 'التسجيل في هذه المجموعة مغلق حالياً.', GROUP_NOT_FOUND: 'هذه المجموعة غير متاحة.',
    CONTACT_REQUIRED: 'أضف رقم هاتف أو بريداً إلكترونياً للتواصل معك.', NAME_REQUIRED: 'أدخل اسمك.', NOT_STAFF: 'هذه العملية خاصة بالفريق المعتمد.',
    GROUP_REQUIRED: 'اختر المجموعة قبل التأكيد.', NOT_CONFIRMED: 'الحضور يُسجَّل للمشاركين المؤكَّدين فقط.', BAD_STATUS: 'حالة غير صالحة.', BAD_KEY: 'أعد المحاولة.',
    SLOT_TAKEN: 'هذا الموعد لم يعد متاحاً، اختر ساعة أخرى.', BAD_TIME: 'هذا الوقت غير صالح، اختر موعداً قادماً.', TOO_MANY: 'محاولات كثيرة، أعد المحاولة لاحقاً أو راسلنا عبر واتساب.', CONSENT_REQUIRED: 'يرجى الموافقة أولاً.',
    ALREADY_IN_GROUP: 'هذا الشخص مسجَّل مسبقاً في هذه المجموعة.', NOT_FOUND: 'هذا الطلب غير موجود.', OFFLINE: 'تعذّر الاتصال بالخادم ولم يُحفظ طلبك. أعد المحاولة أو راسلنا عبر واتساب.'
  };
  const err = code => { const e = new Error(MSG[code] || code); e.code = code; return e; };
  const fromServer = e => { const m = String((e && e.message) || e); const k = Object.keys(MSG).find(c => m.includes(c)); return k ? err(k) : new Error(m); };
  const normContact = (phone, email) => { const p = String(phone || '').replace(/\D/g, ''); if (p.length >= 6) return 'p:' + p.replace(/^00213|^213/, '0'); const e = String(email || '').trim().toLowerCase(); return e.includes('@') ? 'e:' + e : ''; };
  const newKey = () => (crypto.randomUUID ? crypto.randomUUID() : 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2));
  const now = () => new Date().toISOString();
  const C = () => window.TWC;
  const api = { RS, SS, ACTIVE, newKey, normContact, mode: 'local' };
  window.TWG = api;

  /* ───────── local (preview) ───────── */
  function local(storage) {
    const K = 'twg1:', st = storage || window.localStorage;
    const get = (k, d) => { try { const v = JSON.parse(st.getItem(K + k)); return v == null ? d : v; } catch (e) { return d; } };
    const set = (k, v) => { try { st.setItem(K + k, JSON.stringify(v)); } catch (e) { throw new Error('ذاكرة الجهاز ممتلئة'); } };
    const uid = () => newKey();
    /* one writer at a time: the local stand-in for the server transaction */
    let chain = Promise.resolve();
    const tx = fn => { const p = chain.then(() => fn()); chain = p.catch(() => {}); return p; };
    const me = async () => { try { return C() ? await C().me() : null; } catch (e) { return null; } };
    const staff = async () => { const m = await me(); return !!(m && (m.role === 'therapist' || m.role === 'staff')) || get('staffPreview', false) === true; };
    const needStaff = async () => { if (!(await staff())) throw err('NOT_STAFF'); };
    const G = () => get('groups', []), S2 = () => get('sessions', []), R = () => get('requests', []), A2 = () => get('attendance', []);
    const confirmedIn = (gid, rows) => (rows || R()).filter(r => r.group_id === gid && r.status === 'confirmed').length;
    const pub = (g, rows) => { const c = confirmedIn(g.id, rows), full = c >= g.capacity; const ses = S2().filter(s => s.group_id === g.id && s.status !== 'cancelled' && s.starts_at >= now()).sort((a, b) => a.starts_at < b.starts_at ? -1 : 1);
      return { id: g.id, title: g.title, description: g.description || '', delivery: g.delivery, program: g.program || '', location: g.delivery === 'clinic' ? (g.location || '') : '', schedule_text: g.schedule_text || '', start_date: g.start_date || null,
        registration: g.registration, waitlist_enabled: !!g.waitlist_enabled, show_remaining: !!g.show_remaining, remaining: g.show_remaining ? Math.max(0, g.capacity - c) : null, full, next_session: ses[0] ? ses[0].starts_at : null }; };
    return {
      ready: Promise.resolve(),
      isStaff: staff,
      setStaffPreview: on => set('staffPreview', !!on),
      listGroups: async (o = {}) => G().filter(g => g.published && (!o.delivery || g.delivery === o.delivery) && (o.program == null || (g.program || '') === o.program)).map(g => pub(g)),
      settings: async k => get('settings', {})[k] || null,
      saveSettings: async (k, v) => { await needStaff(); const x = get('settings', {}); x[k] = v; set('settings', x); return v; },
      submitRequest: o => tx(async () => {
        if (C() && C().offline) throw err('OFFLINE'); /* never tell a visitor «received» when nothing reached the server */
        if (!o || !o.key || String(o.key).length < 8) throw err('BAD_KEY');
        const rows = R(); const dup = rows.find(r => r.idempotency_key === o.key); if (dup) return { id: dup.id, status: dup.status, duplicate: true };
        const name = String(o.full_name || '').trim(); if (name.length < 2) throw err('NAME_REQUIRED');
        const ck = normContact(o.phone, o.email); if (!ck) throw err('CONTACT_REQUIRED');
        let status = 'pending_review', delivery = o.delivery === 'clinic' ? 'clinic' : 'online', gid = o.group_id || null;
        if (gid) { const g = G().find(x => x.id === gid && x.published); if (!g) throw err('GROUP_NOT_FOUND'); if (g.registration !== 'open') throw err('REGISTRATION_CLOSED');
          if (confirmedIn(g.id, rows) >= g.capacity) { if (g.waitlist_enabled) status = 'waitlisted'; else throw err('GROUP_FULL'); } delivery = g.delivery; }
        const same = rows.find(r => (r.group_id || 'none:' + r.delivery) === (gid || 'none:' + delivery) && r.contact_key === ck && ACTIVE.includes(r.status));
        if (same) return { id: same.id, status: same.status, duplicate: true };
        const m = await me();
        const r = { id: uid(), group_id: gid, delivery, program: String(o.program || ''), track: ['bac', 'bem'].includes(o.track) ? o.track : '', requester: o.requester === 'guardian' ? 'guardian' : (o.requester === 'adult' ? 'adult' : ''), user_id: m ? m.id : null, full_name: name, phone: String(o.phone || '').trim(), email: String(o.email || '').trim(), preferred_contact: o.preferred || 'whatsapp', contact_key: ck, status, idempotency_key: o.key, created_at: now(), updated_at: now(), decided_at: null };
        rows.push(r); set('requests', rows); return { id: r.id, status: r.status, duplicate: false };
      }),
      myRequests: async () => { const m = await me(); if (!m) return []; const acc = get('access', {});
        return R().filter(r => r.user_id === m.id).map(r => { const g = G().find(x => x.id === r.group_id) || {}; return { id: r.id, status: r.status, delivery: r.delivery, group_title: g.title || '', created_at: r.created_at, access_link: r.status === 'confirmed' && r.delivery === 'online' && r.group_id ? (acc[r.group_id] || null) : null }; }); },
      /* staff */
      staffGroups: async () => { await needStaff(); const rows = R(), acc = get('access', {}); return G().map(g => Object.assign({}, g, { access_link: acc[g.id] || '', confirmed: confirmedIn(g.id, rows), pending: rows.filter(r => r.group_id === g.id && r.status === 'pending_review').length, waitlisted: rows.filter(r => r.group_id === g.id && r.status === 'waitlisted').length })); },
      saveGroup: async g => { await needStaff(); const all = G(); let x = g.id && all.find(y => y.id === g.id); if (!x) { x = { id: uid(), created_at: now() }; all.push(x); }
        ['title', 'description', 'delivery', 'program', 'location', 'schedule_text', 'start_date', 'registration', 'waitlist_enabled', 'show_remaining', 'published'].forEach(k => { if (k in g) x[k] = g[k]; });
        x.capacity = Math.max(1, parseInt(g.capacity != null ? g.capacity : x.capacity, 10) || 1); x.delivery = x.delivery === 'clinic' ? 'clinic' : 'online'; x.registration = x.registration === 'open' ? 'open' : 'closed'; x.updated_at = now(); set('groups', all);
        if ('access_link' in g) { const acc = get('access', {}); if (g.access_link) acc[x.id] = String(g.access_link).trim(); else delete acc[x.id]; set('access', acc); }
        return x; },
      sessions: async gid => (await staff() || G().some(g => g.id === gid && g.published)) ? S2().filter(s => s.group_id === gid).sort((a, b) => a.starts_at < b.starts_at ? -1 : 1) : [],
      saveSession: async s => { await needStaff(); if (s.status && !SS.includes(s.status)) throw err('BAD_STATUS'); const all = S2(); let x = s.id && all.find(y => y.id === s.id); if (!x) { x = { id: uid(), group_id: s.group_id, status: 'scheduled', created_at: now() }; all.push(x); }
        ['starts_at', 'duration_min', 'status', 'note'].forEach(k => { if (k in s) x[k] = s[k]; }); x.updated_at = now(); set('sessions', all); return x; },
      requests: async (o = {}) => { await needStaff(); return R().filter(r => (o.group_id === undefined || r.group_id === o.group_id) && (!o.delivery || r.delivery === o.delivery)).sort((a, b) => a.created_at < b.created_at ? 1 : -1); },
      decide: (id, status, groupId) => tx(async () => {
        await needStaff(); if (!RS.includes(status)) throw err('BAD_STATUS');
        const rows = R(), r = rows.find(x => x.id === id); if (!r) throw err('GROUP_NOT_FOUND');
        if (groupId) { const g = G().find(x => x.id === groupId); if (!g) throw err('GROUP_NOT_FOUND'); r.group_id = g.id; r.delivery = g.delivery; }
        if (status === 'confirmed' && r.status !== 'confirmed') { if (!r.group_id) throw err('GROUP_REQUIRED'); const g = G().find(x => x.id === r.group_id); if (confirmedIn(g.id, rows) >= g.capacity) throw err('GROUP_FULL'); }
        r.status = status; r.decided_at = now(); r.updated_at = now(); set('requests', rows);
        const n = get('notices', []); n.unshift({ id: uid(), kind: 'status', group_id: r.group_id, request_id: r.id, user_id: r.user_id, message: status, created_at: now() }); set('notices', n.slice(0, 500));
        return r; }),
      attendance: async sid => { await needStaff(); return A2().filter(a => a.session_id === sid); },
      setAttendance: (sid, rid, present) => tx(async () => { await needStaff(); const s = S2().find(x => x.id === sid), r = R().find(x => x.id === rid);
        if (!s || !r || r.group_id !== s.group_id || r.status !== 'confirmed') throw err('NOT_CONFIRMED');
        const all = A2(); let a = all.find(x => x.session_id === sid && x.request_id === rid); if (!a) { a = { session_id: sid, request_id: rid }; all.push(a); } a.present = !!present; a.recorded_at = now(); set('attendance', all); return a; }),
      notifyGroup: async (gid, message) => { await needStaff(); const rec = R().filter(r => r.group_id === gid && r.status === 'confirmed');
        const n = get('notices', []); rec.forEach(r => n.unshift({ id: uid(), kind: 'change', group_id: gid, request_id: r.id, user_id: r.user_id, message, created_at: now() })); set('notices', n.slice(0, 500));
        return rec.map(r => ({ request_id: r.id, full_name: r.full_name, phone: r.phone, email: r.email, preferred_contact: r.preferred_contact })); }
    };
  }

  /* ───────── live (Supabase) ───────── */
  function live(sb) {
    const ok = r => { if (r.error) throw fromServer(r.error); return r.data; };
    const rpc = (f, a) => sb.rpc(f, a || {}).then(ok);
    return {
      ready: Promise.resolve(),
      isStaff: () => rpc('is_staff').catch(() => false),
      setStaffPreview: () => {},
      listGroups: (o = {}) => rpc('public_groups', { p_delivery: o.delivery || null, p_program: o.program == null ? null : o.program }),
      settings: k => sb.from('site_settings').select('value').eq('key', k).maybeSingle().then(ok).then(r => r ? r.value : null),
      saveSettings: (k, v) => sb.from('site_settings').upsert({ key: k, value: v }).then(ok).then(() => v),
      submitRequest: o => rpc('submit_group_request', { p_group: o.group_id || null, p_delivery: o.delivery || 'online', p_full_name: o.full_name || '', p_phone: o.phone || '', p_email: o.email || '', p_pref: o.preferred || 'whatsapp', p_key: o.key, p_program: o.program || '', p_track: o.track || '', p_requester: o.requester || '' }),
      myRequests: () => rpc('my_group_requests'),
      staffGroups: async () => { const [g, a, r] = await Promise.all([sb.from('groups').select('*').order('created_at', { ascending: false }).then(ok), sb.from('group_access').select('*').then(ok), sb.from('group_requests').select('group_id,status').then(ok)]);
        return g.map(x => Object.assign({}, x, { access_link: (a.find(y => y.group_id === x.id) || {}).access_link || '', confirmed: r.filter(y => y.group_id === x.id && y.status === 'confirmed').length, pending: r.filter(y => y.group_id === x.id && y.status === 'pending_review').length, waitlisted: r.filter(y => y.group_id === x.id && y.status === 'waitlisted').length })); },
      saveGroup: async g => { const row = {}; ['id', 'title', 'description', 'delivery', 'program', 'location', 'schedule_text', 'start_date', 'registration', 'waitlist_enabled', 'show_remaining', 'published', 'capacity'].forEach(k => { if (k in g && g[k] !== undefined) row[k] = g[k]; });
        const id = row.id; delete row.id; if (row.title == null && !id) row.title = ''; const x = await (id ? sb.from('groups').update(row).eq('id', id) : sb.from('groups').insert(row)).select().single().then(ok);
        if ('access_link' in g) { if (g.access_link) await sb.from('group_access').upsert({ group_id: x.id, access_link: String(g.access_link).trim() }).then(ok); else await sb.from('group_access').delete().eq('group_id', x.id).then(ok); }
        return x; },
      sessions: gid => sb.from('group_sessions').select('*').eq('group_id', gid).order('starts_at').then(ok),
      saveSession: s => { const row = {}; ['id', 'group_id', 'starts_at', 'duration_min', 'status', 'note'].forEach(k => { if (k in s && s[k] !== undefined) row[k] = s[k]; }); const id = row.id; delete row.id; return (id ? sb.from('group_sessions').update(row).eq('id', id) : sb.from('group_sessions').insert(row)).select().single().then(ok); },
      requests: (o = {}) => { let q = sb.from('group_requests').select('*').order('created_at', { ascending: false }); if (o.group_id !== undefined) q = o.group_id ? q.eq('group_id', o.group_id) : q.is('group_id', null); if (o.delivery) q = q.eq('delivery', o.delivery); return q.then(ok); },
      decide: (id, status, groupId) => rpc('decide_group_request', { p_request: id, p_status: status, p_group: groupId || null }),
      attendance: sid => sb.from('group_attendance').select('*').eq('session_id', sid).then(ok),
      setAttendance: (sid, rid, present) => rpc('set_group_attendance', { p_session: sid, p_request: rid, p_present: !!present }),
      notifyGroup: (gid, message) => rpc('notify_group', { p_group: gid, p_message: message })
    };
  }

  let impl = null;
  const pick = () => { const c = C(); const sb = c && c.client && c.client(); impl = sb ? live(sb) : local(); api.mode = sb ? 'live' : 'local'; return impl.ready; };
  api.ready = (C() && C().ready ? C().ready.catch(() => {}) : Promise.resolve()).then(pick).catch(() => { impl = local(); api.mode = 'local'; });
  ['isStaff', 'setStaffPreview', 'listGroups', 'settings', 'saveSettings', 'submitRequest', 'myRequests', 'staffGroups', 'saveGroup', 'sessions', 'saveSession', 'requests', 'decide', 'attendance', 'setAttendance', 'notifyGroup']
    .forEach(k => { api[k] = (...a) => api.ready.then(() => impl[k](...a)); });
  api._local = local; /* used by the automated tests */

  /* ───────── individual appointments (window.TWB), used by booking.js and therapist.js ─────────
     No table is readable by visitors. The random key kept on the visitor's device lets them follow or cancel their own request. */
  const uuid = () => { if (crypto.randomUUID) return crypto.randomUUID(); const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128; const h = [...b].map(x => x.toString(16).padStart(2, '0')).join(''); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`; };
  const db = () => api.ready.then(() => { const c = C(), sb = c && c.client && c.client(); if (!sb) throw err('OFFLINE'); return sb; });
  const bad = r => { if (r.error) throw fromServer(r.error); return r.data; };
  window.TWB = {
    newKey: uuid,
    taken: () => db().then(sb => sb.rpc('taken_slots').then(bad)),
    submit: o => db().then(sb => sb.rpc('submit_appointment', { p_key: o.key, p_starts_at: o.start, p_kind: o.kind, p_package: o.pkg || '', p_full_name: o.name || '', p_phone: o.phone || '', p_email: o.email || '', p_note: o.note || '', p_consent: !!o.consent }).then(bad)),
    cancel: key => db().then(sb => sb.rpc('cancel_appointment', { p_key: key }).then(bad)),
    status: keys => db().then(sb => sb.rpc('appointment_status', { p_keys: keys }).then(bad)),
    list: () => db().then(sb => sb.from('appointments').select('*').order('created_at', { ascending: false }).limit(300).then(bad)),
    decide: (id, status) => db().then(sb => sb.rpc('decide_appointment', { p_id: id, p_status: status }).then(bad))
  };
})();
