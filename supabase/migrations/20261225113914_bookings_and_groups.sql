-- Tabti Psy Wellness: individual appointments + therapy groups.
-- Visitors never touch the tables directly: they go through the functions below.
-- Only the therapist account reads or decides on requests.

create or replace function private.touch_updated() returns trigger language plpgsql set search_path to '' as $$
begin new.updated_at := now(); return new; end $$;

create or replace function private.contact_key(p_phone text, p_email text) returns text language sql immutable set search_path to '' as $$
  select case
    when length(regexp_replace(coalesce(p_phone,''), '\D', '', 'g')) >= 6
      then 'p:' || regexp_replace(regexp_replace(coalesce(p_phone,''), '\D', '', 'g'), '^(00213|213)', '0')
    when position('@' in coalesce(p_email,'')) > 1 then 'e:' || lower(btrim(p_email))
    else '' end $$;

-- ───────── individual appointments ─────────
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_key uuid not null unique,
  user_id uuid references auth.users(id) on delete cascade,
  starts_at timestamptz not null,
  kind text not null check (kind in ('online','clinic')),
  package text not null default '' check (char_length(package) <= 120),
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null default '' check (char_length(phone) <= 30),
  email text not null default '' check (char_length(email) <= 160),
  contact_key text not null,
  note text not null default '' check (char_length(note) <= 200),
  consent_at timestamptz not null,
  status text not null default 'requested' check (status in ('requested','confirmed','declined','cancelled','completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  decided_at timestamptz
);
create unique index appointments_one_confirmed_per_slot on public.appointments (starts_at) where status = 'confirmed';
create index appointments_created on public.appointments (created_at desc);
create index appointments_user on public.appointments (user_id);
create index appointments_contact on public.appointments (contact_key);

-- ───────── groups ─────────
create table public.groups (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 160),
  description text not null default '' check (char_length(description) <= 600),
  delivery text not null default 'online' check (delivery in ('online','clinic')),
  program text not null default '' check (char_length(program) <= 40),
  location text not null default '' check (char_length(location) <= 200),
  schedule_text text not null default '' check (char_length(schedule_text) <= 160),
  start_date date,
  capacity int not null default 8 check (capacity between 1 and 200),
  registration text not null default 'closed' check (registration in ('open','closed')),
  waitlist_enabled boolean not null default false,
  show_remaining boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.group_access (
  group_id uuid primary key references public.groups(id) on delete cascade,
  access_link text not null check (access_link ~ '^https://' and char_length(access_link) <= 500)
);
create table public.group_sessions (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  starts_at timestamptz not null,
  duration_min int not null default 90 check (duration_min between 15 and 600),
  status text not null default 'scheduled' check (status in ('scheduled','postponed','cancelled','completed')),
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index group_sessions_group on public.group_sessions (group_id, starts_at);
create table public.group_requests (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references public.groups(id) on delete set null,
  delivery text not null check (delivery in ('online','clinic')),
  program text not null default '' check (char_length(program) <= 40),
  track text not null default '' check (track in ('','bac','bem')),
  requester text not null default '' check (requester in ('','adult','guardian')),
  user_id uuid references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null default '' check (char_length(phone) <= 30),
  email text not null default '' check (char_length(email) <= 160),
  preferred_contact text not null default 'whatsapp' check (preferred_contact in ('whatsapp','phone','email')),
  contact_key text not null,
  status text not null default 'pending_review' check (status in ('pending_review','confirmed','waitlisted','cancelled','declined')),
  idempotency_key text not null unique check (char_length(idempotency_key) between 8 and 80),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  decided_at timestamptz
);
create unique index group_requests_one_active on public.group_requests (coalesce(group_id::text, 'none:' || delivery), contact_key)
  where status in ('pending_review','confirmed','waitlisted');
create index group_requests_group on public.group_requests (group_id, status);
create index group_requests_user on public.group_requests (user_id);
create table public.group_attendance (
  session_id uuid not null references public.group_sessions(id) on delete cascade,
  request_id uuid not null references public.group_requests(id) on delete cascade,
  present boolean not null default false,
  recorded_at timestamptz not null default now(),
  primary key (session_id, request_id)
);
create index group_attendance_request on public.group_attendance (request_id);
create table public.group_notices (
  id bigint generated always as identity primary key,
  group_id uuid not null references public.groups(id) on delete cascade,
  message text not null check (char_length(message) between 1 and 800),
  recipients int not null default 0,
  created_at timestamptz not null default now()
);
create index group_notices_group on public.group_notices (group_id);
create table public.site_settings (
  key text primary key check (key ~ '^[a-z0-9_]{2,60}$'),
  value jsonb not null,
  is_public boolean not null default true,
  updated_at timestamptz not null default now()
);

create trigger touch before update on public.appointments   for each row execute function private.touch_updated();
create trigger touch before update on public.groups         for each row execute function private.touch_updated();
create trigger touch before update on public.group_sessions for each row execute function private.touch_updated();
create trigger touch before update on public.group_requests for each row execute function private.touch_updated();
create trigger touch before update on public.site_settings  for each row execute function private.touch_updated();

-- ───────── table access ─────────
alter table public.appointments     enable row level security;
alter table public.groups           enable row level security;
alter table public.group_access     enable row level security;
alter table public.group_sessions   enable row level security;
alter table public.group_requests   enable row level security;
alter table public.group_attendance enable row level security;
alter table public.group_notices    enable row level security;
alter table public.site_settings    enable row level security;

revoke all on public.appointments, public.groups, public.group_access, public.group_sessions, public.group_requests,
  public.group_attendance, public.group_notices, public.site_settings from anon, authenticated;
grant select on public.appointments, public.group_requests, public.group_attendance, public.group_notices to authenticated;
grant select, insert, update on public.groups, public.group_sessions, public.site_settings to authenticated;
grant select, insert, update, delete on public.group_access to authenticated;
grant select on public.site_settings to anon;

create policy own_or_staff_read on public.appointments for select to authenticated using (user_id = (select auth.uid()) or (select private.is_therapist()));
create policy staff_all on public.groups           for all    to authenticated using ((select private.is_therapist())) with check ((select private.is_therapist()));
create policy staff_all on public.group_access     for all    to authenticated using ((select private.is_therapist())) with check ((select private.is_therapist()));
create policy staff_all on public.group_sessions   for all    to authenticated using ((select private.is_therapist())) with check ((select private.is_therapist()));
create policy own_or_staff_read on public.group_requests for select to authenticated using (user_id = (select auth.uid()) or (select private.is_therapist()));
create policy staff_read on public.group_attendance for select to authenticated using ((select private.is_therapist()));
create policy staff_read on public.group_notices    for select to authenticated using ((select private.is_therapist()));
create policy public_read on public.site_settings   for select to anon using (is_public);
create policy read_public_or_staff on public.site_settings for select to authenticated using (is_public or (select private.is_therapist()));
create policy staff_insert on public.site_settings  for insert to authenticated with check ((select private.is_therapist()));
create policy staff_update on public.site_settings  for update to authenticated using ((select private.is_therapist())) with check ((select private.is_therapist()));

-- ───────── appointments: functions ─────────
-- Start times already confirmed for someone (no names, times only) so the calendar can grey them out.
create function public.taken_slots() returns setof timestamptz language sql stable security definer set search_path to '' as $$
  select starts_at from public.appointments where status = 'confirmed' and starts_at >= now() - interval '1 day' order by 1 $$;

create function public.submit_appointment(p_key uuid, p_starts_at timestamptz, p_kind text, p_package text, p_full_name text, p_phone text, p_email text, p_note text, p_consent boolean)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare a public.appointments; ck text := private.contact_key(p_phone, p_email); n text := left(btrim(coalesce(p_full_name,'')),120);
begin
  if p_key is null then raise exception 'BAD_KEY'; end if;
  select * into a from public.appointments where client_key = p_key;
  if found then return jsonb_build_object('status', a.status, 'duplicate', true); end if;
  if length(n) < 2 then raise exception 'NAME_REQUIRED'; end if;
  if ck = '' then raise exception 'CONTACT_REQUIRED'; end if;
  if p_consent is not true then raise exception 'CONSENT_REQUIRED'; end if;
  if p_kind is null or p_kind not in ('online','clinic') then raise exception 'BAD_STATUS'; end if;
  if p_starts_at is null or p_starts_at < now() or p_starts_at > now() + interval '200 days' then raise exception 'BAD_TIME'; end if;
  if exists (select 1 from public.appointments where starts_at = p_starts_at and status = 'confirmed') then raise exception 'SLOT_TAKEN'; end if;
  if (select count(*) from public.appointments where contact_key = ck and created_at > now() - interval '1 day') >= 6
     or (select count(*) from public.appointments where created_at > now() - interval '1 hour') >= 60 then raise exception 'TOO_MANY'; end if;
  insert into public.appointments (client_key, user_id, starts_at, kind, package, full_name, phone, email, contact_key, note, consent_at)
  values (p_key, auth.uid(), p_starts_at, p_kind, left(coalesce(p_package,''),120), n, left(btrim(coalesce(p_phone,'')),30), left(btrim(coalesce(p_email,'')),160), ck, left(btrim(coalesce(p_note,'')),200), now());
  insert into public.notifications (kind, user_id, title) values ('appointment', auth.uid(),
    'طلب موعد: ' || n || ' · ' || to_char(p_starts_at at time zone 'Africa/Algiers', 'YYYY-MM-DD HH24:MI'));
  return jsonb_build_object('status', 'requested', 'duplicate', false);
end $$;

-- The key is a random uuid that only the visitor's own device holds.
create function public.cancel_appointment(p_key uuid) returns boolean language plpgsql security definer set search_path to '' as $$
declare a public.appointments;
begin
  update public.appointments set status = 'cancelled', decided_at = now() where client_key = p_key and status in ('requested','confirmed') returning * into a;
  if not found then return false; end if;
  insert into public.notifications (kind, user_id, title) values ('appointment', a.user_id,
    'إلغاء موعد: ' || a.full_name || ' · ' || to_char(a.starts_at at time zone 'Africa/Algiers', 'YYYY-MM-DD HH24:MI'));
  return true;
end $$;

create function public.appointment_status(p_keys uuid[]) returns table (client_key uuid, status text) language sql stable security definer set search_path to '' as $$
  select a.client_key, a.status from public.appointments a where a.client_key = any (p_keys[1:50]) $$;

create function public.decide_appointment(p_id uuid, p_status text) returns public.appointments language plpgsql security definer set search_path to '' as $$
declare a public.appointments;
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  if p_status is null or p_status not in ('requested','confirmed','declined','cancelled','completed') then raise exception 'BAD_STATUS'; end if;
  update public.appointments set status = p_status, decided_at = now() where id = p_id returning * into a;
  if not found then raise exception 'NOT_FOUND'; end if;
  return a;
exception when unique_violation then raise exception 'SLOT_TAKEN';
end $$;

-- ───────── groups: functions ─────────
create function public.is_staff() returns boolean language sql stable security definer set search_path to '' as $$ select private.is_therapist() $$;

create function public.public_groups(p_delivery text default null, p_program text default null)
returns table (id uuid, title text, description text, delivery text, program text, location text, schedule_text text, start_date date, registration text,
  waitlist_enabled boolean, show_remaining boolean, remaining int, "full" boolean, next_session timestamptz)
language sql stable security definer set search_path to '' as $$
  select g.id, g.title, g.description, g.delivery, g.program, case when g.delivery = 'clinic' then g.location else '' end, g.schedule_text, g.start_date, g.registration,
    g.waitlist_enabled, g.show_remaining, case when g.show_remaining then greatest(0, g.capacity - c.n) end, c.n >= g.capacity,
    (select min(s.starts_at) from public.group_sessions s where s.group_id = g.id and s.status <> 'cancelled' and s.starts_at >= now())
  from public.groups g cross join lateral (select count(*)::int n from public.group_requests r where r.group_id = g.id and r.status = 'confirmed') c
  where g.published and (p_delivery is null or g.delivery = p_delivery) and (p_program is null or g.program = p_program)
  order by g.start_date nulls last, g.created_at $$;

create function public.submit_group_request(p_group uuid, p_delivery text, p_full_name text, p_phone text, p_email text, p_pref text, p_key text, p_program text default '', p_track text default '', p_requester text default '')
returns jsonb language plpgsql security definer set search_path to '' as $$
declare g public.groups; r public.group_requests; ck text := private.contact_key(p_phone, p_email); n text := left(btrim(coalesce(p_full_name,'')),120);
  st text := 'pending_review'; dv text := case when p_delivery = 'clinic' then 'clinic' else 'online' end;
begin
  if p_key is null or length(p_key) < 8 or length(p_key) > 80 then raise exception 'BAD_KEY'; end if;
  select * into r from public.group_requests where idempotency_key = p_key;
  if found then return jsonb_build_object('status', r.status, 'duplicate', true); end if;
  if length(n) < 2 then raise exception 'NAME_REQUIRED'; end if;
  if ck = '' then raise exception 'CONTACT_REQUIRED'; end if;
  if p_group is not null then
    select * into g from public.groups where id = p_group and published;
    if not found then raise exception 'GROUP_NOT_FOUND'; end if;
    if g.registration <> 'open' then raise exception 'REGISTRATION_CLOSED'; end if;
    dv := g.delivery;
    if (select count(*) from public.group_requests where group_id = g.id and status = 'confirmed') >= g.capacity then
      if g.waitlist_enabled then st := 'waitlisted'; else raise exception 'GROUP_FULL'; end if;
    end if;
  end if;
  if (select count(*) from public.group_requests where created_at > now() - interval '1 hour') >= 60 then raise exception 'TOO_MANY'; end if;
  insert into public.group_requests (group_id, delivery, program, track, requester, user_id, full_name, phone, email, preferred_contact, contact_key, status, idempotency_key)
  values (p_group, dv, left(coalesce(p_program,''),40), case when p_track in ('bac','bem') then p_track else '' end, case when p_requester in ('adult','guardian') then p_requester else '' end,
    auth.uid(), n, left(btrim(coalesce(p_phone,'')),30), left(btrim(coalesce(p_email,'')),160), case when p_pref in ('whatsapp','phone','email') then p_pref else 'whatsapp' end, ck, st, p_key)
  on conflict do nothing;
  -- Same answer whether or not this contact was already enrolled: nobody can test someone else's number.
  if found then
    insert into public.notifications (kind, user_id, title) values ('group_request', auth.uid(), 'طلب مجموعة: ' || n || coalesce(' · ' || g.title, case dv when 'clinic' then ' · العيادة' else ' · أونلاين' end));
  end if;
  return jsonb_build_object('status', st, 'duplicate', false);
end $$;

create function public.my_group_requests() returns table (id uuid, status text, delivery text, group_title text, created_at timestamptz, access_link text)
language sql stable security definer set search_path to '' as $$
  select r.id, r.status, r.delivery, coalesce(g.title,''), r.created_at, case when r.status = 'confirmed' and r.delivery = 'online' then a.access_link end
  from public.group_requests r left join public.groups g on g.id = r.group_id left join public.group_access a on a.group_id = r.group_id
  where r.user_id = (select auth.uid()) order by r.created_at desc $$;

create function public.decide_group_request(p_request uuid, p_status text, p_group uuid default null) returns public.group_requests
language plpgsql security definer set search_path to '' as $$
declare r public.group_requests; g public.groups; gid uuid;
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  if p_status is null or p_status not in ('pending_review','confirmed','waitlisted','cancelled','declined') then raise exception 'BAD_STATUS'; end if;
  select * into r from public.group_requests where id = p_request for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  gid := coalesce(p_group, r.group_id);
  if gid is not null then select * into g from public.groups where id = gid for update; if not found then raise exception 'GROUP_NOT_FOUND'; end if; end if;
  if p_status = 'confirmed' then
    if gid is null then raise exception 'GROUP_REQUIRED'; end if;
    if (select count(*) from public.group_requests where group_id = gid and status = 'confirmed' and id <> r.id) >= g.capacity then raise exception 'GROUP_FULL'; end if;
  end if;
  update public.group_requests set status = p_status, group_id = gid, delivery = coalesce(g.delivery, delivery), decided_at = now() where id = r.id returning * into r;
  return r;
exception when unique_violation then raise exception 'ALREADY_IN_GROUP';
end $$;

create function public.set_group_attendance(p_session uuid, p_request uuid, p_present boolean) returns void language plpgsql security definer set search_path to '' as $$
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  if not exists (select 1 from public.group_sessions s join public.group_requests r on r.group_id = s.group_id where s.id = p_session and r.id = p_request and r.status = 'confirmed') then raise exception 'NOT_CONFIRMED'; end if;
  insert into public.group_attendance (session_id, request_id, present) values (p_session, p_request, coalesce(p_present,false))
  on conflict (session_id, request_id) do update set present = excluded.present, recorded_at = now();
end $$;

create function public.notify_group(p_group uuid, p_message text) returns table (request_id uuid, full_name text, phone text, email text, preferred_contact text)
language plpgsql security definer set search_path to '' as $$
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  insert into public.group_notices (group_id, message, recipients)
    select p_group, left(btrim(p_message),800), count(*) from public.group_requests q where q.group_id = p_group and q.status = 'confirmed';
  return query select q.id, q.full_name, q.phone, q.email, q.preferred_contact from public.group_requests q where q.group_id = p_group and q.status = 'confirmed' order by q.full_name;
end $$;

-- ───────── function access: closed by default, then opened one by one ─────────
revoke execute on function public.taken_slots(), public.submit_appointment(uuid,timestamptz,text,text,text,text,text,text,boolean), public.cancel_appointment(uuid),
  public.appointment_status(uuid[]), public.decide_appointment(uuid,text), public.is_staff(), public.public_groups(text,text),
  public.submit_group_request(uuid,text,text,text,text,text,text,text,text,text), public.my_group_requests(), public.decide_group_request(uuid,text,uuid),
  public.set_group_attendance(uuid,uuid,boolean), public.notify_group(uuid,text) from public, anon, authenticated;
grant execute on function public.taken_slots(), public.submit_appointment(uuid,timestamptz,text,text,text,text,text,text,boolean), public.cancel_appointment(uuid),
  public.appointment_status(uuid[]), public.public_groups(text,text), public.submit_group_request(uuid,text,text,text,text,text,text,text,text,text) to anon, authenticated;
grant execute on function public.is_staff(), public.decide_appointment(uuid,text), public.my_group_requests(), public.decide_group_request(uuid,text,uuid),
  public.set_group_attendance(uuid,uuid,boolean), public.notify_group(uuid,text) to authenticated;
