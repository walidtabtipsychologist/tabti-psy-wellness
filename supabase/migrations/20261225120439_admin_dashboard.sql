-- User list for the control panel (therapist account only).
create function public.admin_users() returns table (id uuid, email text, full_name text, phone text, kind text, age_group text, role text, created_at timestamptz, last_seen_at timestamptz, activated boolean, suspended boolean, appointments int)
language plpgsql stable security definer set search_path to '' as $$
begin
  if not private.is_therapist() then raise exception 'NOT_STAFF'; end if;
  return query select p.id, u.email::text, p.full_name, p.phone, p.kind, p.age_group, p.role, p.created_at, p.last_seen_at,
    u.email_confirmed_at is not null, coalesce(u.banned_until > now(), false),
    (select count(*)::int from public.appointments a where a.user_id = p.id)
  from public.profiles p join auth.users u on u.id = p.id order by p.created_at desc;
end $$;

-- An invited user accepts the data notice when choosing a password.
create function public.accept_consent() returns void language sql security definer set search_path to '' as $$
  update public.profiles set consent_at = coalesce(consent_at, now()) where id = (select auth.uid()) $$;

revoke execute on function public.admin_users(), public.accept_consent() from public, anon, authenticated;
grant execute on function public.admin_users(), public.accept_consent() to authenticated;
