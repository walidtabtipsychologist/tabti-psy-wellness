create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  phone text not null default '' check (char_length(phone) <= 30),
  kind text not null default 'browser' check (kind in ('client','browser')),
  age_group text not null default '' check (age_group in ('','teen','adult','senior')),
  role text not null default 'user' check (role in ('user','therapist')),
  consent_at timestamptz,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
create table public.doc_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  doc text not null check (doc ~ '^[a-z0-9-]{2,60}$'),
  action text not null check (action in ('print','pdf','order')),
  created_at timestamptz not null default now()
);
create index on public.doc_events (user_id, created_at desc);
create index on public.doc_events (doc);
create table public.page_views (
  id bigint generated always as identity primary key,
  session uuid not null,
  page text not null check (page ~ '^[a-z0-9-]{1,60}$'),
  created_at timestamptz not null default now()
);
create index on public.page_views (created_at);
create index on public.page_views (session, created_at);
create table public.notifications (
  id bigint generated always as identity primary key,
  kind text not null, user_id uuid references auth.users(id) on delete cascade,
  title text not null, created_at timestamptz not null default now(), read_at timestamptz
);
create index on public.notifications (user_id);

create function private.is_therapist() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'therapist') $$;
grant usage on schema private to authenticated;
revoke all on function private.is_therapist() from public;
grant execute on function private.is_therapist() to authenticated;

create function private.new_user() returns trigger language plpgsql security definer set search_path = '' as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb); n text := left(btrim(coalesce(m->>'full_name', '')), 120);
begin
  insert into public.profiles (id, full_name, phone, kind, age_group, consent_at) values (new.id, n, left(coalesce(m->>'phone',''),30),
    case when m->>'kind' = 'client' then 'client' else 'browser' end,
    case when m->>'age_group' in ('teen','adult','senior') then m->>'age_group' else '' end,
    case when m->>'consent' = 'true' then now() end);
  insert into public.notifications (kind, user_id, title) values ('new_user', new.id, 'حساب جديد: ' || coalesce(nullif(n,''), new.email));
  return new;
end $$;
revoke all on function private.new_user() from public;
create trigger on_auth_user_created after insert on auth.users for each row execute function private.new_user();

alter table public.profiles enable row level security;
alter table public.doc_events enable row level security;
alter table public.page_views enable row level security;
alter table public.notifications enable row level security;
revoke all on public.profiles, public.doc_events, public.page_views, public.notifications from anon, authenticated;
grant select on public.profiles, public.doc_events, public.notifications to authenticated;
grant update (full_name, phone, age_group) on public.profiles to authenticated;
grant update (read_at) on public.notifications to authenticated;
create policy own_or_staff_read on public.profiles for select to authenticated using (id = (select auth.uid()) or (select private.is_therapist()));
create policy own_update on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy own_or_staff_docs on public.doc_events for select to authenticated using (user_id = (select auth.uid()) or (select private.is_therapist()));
create policy staff_notif_read on public.notifications for select to authenticated using ((select private.is_therapist()));
create policy staff_notif_mark on public.notifications for update to authenticated using ((select private.is_therapist())) with check ((select private.is_therapist()));

create function public.touch_seen() returns void language sql security definer set search_path = '' as
$$ update public.profiles set last_seen_at = now() where id = (select auth.uid()) $$;

create function public.log_doc(p_doc text, p_action text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'AUTH_REQUIRED'; end if;
  if (select count(*) from public.doc_events where user_id = auth.uid() and created_at > now() - interval '1 day') >= 200 then return; end if;
  insert into public.doc_events (user_id, doc, action) values (auth.uid(), p_doc, p_action);
end $$;

create function public.track_view(p_session uuid, p_page text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_session is null or p_page is null or p_page !~ '^[a-z0-9-]{1,60}$' then return; end if;
  if (select count(*) from public.page_views where session = p_session and created_at > now() - interval '1 day') >= 200 then return; end if;
  if (select count(*) from public.page_views where created_at > now() - interval '1 minute') >= 600 then return; end if;
  insert into public.page_views (session, page) values (p_session, p_page);
end $$;

create function public.therapist_users() returns table (id uuid, email text, full_name text, phone text, kind text, age_group text, role text, created_at timestamptz, last_seen_at timestamptz, last_activity timestamptz, drafts int, submitted int, reviewed int, docs jsonb)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  return query select p.id, u.email::text, p.full_name, p.phone, p.kind, p.age_group, p.role, p.created_at, p.last_seen_at,
    (select max(d.created_at) from public.doc_events d where d.user_id = p.id), 0, 0, 0,
    coalesce((select jsonb_agg(jsonb_build_object('doc', x.doc, 'n', x.n) order by x.n desc) from (select d.doc, count(*) n from public.doc_events d where d.user_id = p.id group by d.doc order by 2 desc limit 20) x), '[]'::jsonb)
  from public.profiles p join auth.users u on u.id = p.id where p.role = 'user' order by p.created_at desc;
end $$;

create function public.set_user_kind(p_user uuid, p_kind text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  update public.profiles set kind = p_kind where id = p_user;
end $$;

create function public.site_stats(p_days int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare t timestamptz := now() - make_interval(days => least(greatest(coalesce(p_days,30),1),365));
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  return jsonb_build_object(
    'accounts', (select count(*) from public.profiles where role = 'user'),
    'new_accounts', (select count(*) from public.profiles where role = 'user' and created_at >= t),
    'visits', (select count(distinct session) from public.page_views where created_at >= t),
    'views', (select count(*) from public.page_views where created_at >= t),
    'docs', (select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) from (select doc, count(*) filter (where action = 'print') as print, count(*) filter (where action = 'pdf') as pdf, count(*) filter (where action = 'order') as orders, count(distinct user_id) as people from public.doc_events where created_at >= t group by doc order by count(*) desc limit 30) x),
    'pages', (select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) from (select page, count(*) as views, count(distinct session) as visits from public.page_views where created_at >= t group by page order by 2 desc limit 30) x));
end $$;

create function public.delete_my_account() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'AUTH_REQUIRED'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.touch_seen(), public.log_doc(text,text), public.track_view(uuid,text), public.therapist_users(), public.set_user_kind(uuid,text), public.site_stats(int), public.delete_my_account() from public, anon, authenticated;
grant execute on function public.touch_seen(), public.log_doc(text,text), public.therapist_users(), public.set_user_kind(uuid,text), public.site_stats(int), public.delete_my_account() to authenticated;
grant execute on function public.track_view(uuid,text) to anon, authenticated;
alter publication supabase_realtime add table public.notifications;
