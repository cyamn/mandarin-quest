create table scores (
  player uuid, lang text, week date, name text not null, xp int not null,
  primary key (player, lang, week)
);
alter table scores enable row level security; -- no direct access, only the functions below

create function submit_score(p_player uuid, p_name text, p_lang text, p_xp int)
returns void language sql security definer set search_path = public as $$
  insert into scores values (p_player, p_lang, date_trunc('week', now() at time zone 'utc')::date,
    left(trim(p_name), 20), least(greatest(p_xp, 0), 20000))
  on conflict (player, lang, week) do update set name = excluded.name, xp = greatest(scores.xp, excluded.xp);
$$;

create function leaderboard(p_player uuid, p_lang text)
returns table(pos bigint, name text, xp int, me boolean)
language sql security definer set search_path = public as $$
  select * from (
    select rank() over (order by s.xp desc) as pos, s.name, s.xp, s.player = p_player as me
    from scores s where s.lang = p_lang and s.week = date_trunc('week', now() at time zone 'utc')::date
  ) t where pos <= 20 or me order by pos limit 25;
$$;

create table members (player uuid primary key, code text not null);
alter table members enable row level security;
create function join_league(p_player uuid, p_code text) returns void language sql security definer set search_path = public as $$
  delete from members where player = p_player;
  insert into members select p_player, upper(p_code) where length(p_code) = 6;
$$;
create function friends(p_player uuid, p_lang text) returns table(pos bigint, name text, xp int, me boolean)
language sql security definer set search_path = public as $$
  select rank() over (order by s.xp desc), s.name, s.xp, s.player = p_player
  from members m join scores s using (player)
  where m.code = (select code from members where player = p_player)
    and s.lang = p_lang and s.week = date_trunc('week', now() at time zone 'utc')::date
  order by s.xp desc limit 50;
$$;
