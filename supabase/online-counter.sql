-- Super Wassel : compteur de joueurs connectés, conçu pour des centaines de joueurs simultanés.
-- À exécuter UNE FOIS dans Supabase : SQL Editor > New query > coller > Run.
--
-- Principe : au lieu d'une connexion temps réel permanente par visiteur (Supabase Realtime Presence,
-- limité à 200 connexions en Free et 500 en Pro), chaque page envoie un petit "ping" toutes les ~45 s.
-- Le serveur répond avec le nombre de joueurs vus dans les 2 dernières minutes.
-- Aucune donnée personnelle : seulement un identifiant aléatoire de session.

create table if not exists public.site_online (
  player_id uuid primary key,
  playing   boolean not null default false,
  last_seen timestamptz not null default now()
);

create index if not exists site_online_last_seen_idx on public.site_online (last_seen);

-- Sécurité : la table n'est jamais accessible directement depuis le navigateur.
alter table public.site_online enable row level security;
revoke all on public.site_online from anon, authenticated;

create or replace function public.sw_ping(p_id uuid, p_playing boolean default false)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_online  integer;
  v_playing integer;
begin
  -- enregistre / rafraîchit ce visiteur
  insert into public.site_online as s (player_id, playing, last_seen)
  values (p_id, coalesce(p_playing, false), now())
  on conflict (player_id) do update
    set playing = excluded.playing, last_seen = excluded.last_seen;

  -- ménage occasionnel (1 ping sur 50) : supprime les sessions inactives depuis 10 min
  if random() < 0.02 then
    delete from public.site_online where last_seen < now() - interval '10 minutes';
  end if;

  select count(*), count(*) filter (where playing)
    into v_online, v_playing
    from public.site_online
   where last_seen > now() - interval '2 minutes';

  return json_build_object('online', v_online, 'playing', v_playing);
end;
$$;

-- Lecture seule (sans enregistrer le visiteur), pratique pour tester.
create or replace function public.sw_online()
returns json
language sql
security definer
set search_path = public
stable
as $$
  select json_build_object(
    'online',  count(*),
    'playing', count(*) filter (where playing)
  )
  from public.site_online
  where last_seen > now() - interval '2 minutes';
$$;

revoke all on function public.sw_ping(uuid, boolean) from public;
revoke all on function public.sw_online() from public;
grant execute on function public.sw_ping(uuid, boolean) to anon, authenticated;
grant execute on function public.sw_online() to anon, authenticated;
