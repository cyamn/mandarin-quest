-- Weekly promotion leagues. Run once, after supabase.sql.
alter table scores add column tier int not null default 0; -- 0 bronze, 1 silver, 2 gold

create function my_tier(p_player uuid, p_lang text) returns int
language plpgsql security definer set search_path = public as $$
declare wk date := date_trunc('week', now() at time zone 'utc')::date; prev scores; n int; above int; below int;
begin
  select * into prev from scores where player = p_player and lang = p_lang and week < wk order by week desc limit 1;
  if not found then return 0; end if;
  if prev.week < wk - 7 then return prev.tier; end if;
  select count(*), count(*) filter (where xp > prev.xp), count(*) filter (where xp < prev.xp)
    into n, above, below from scores where lang = p_lang and week = prev.week and tier = prev.tier;
  if n >= 4 and above < n / 4.0 then return least(prev.tier + 1, 2); end if;
  if n >= 4 and below < n / 4.0 then return greatest(prev.tier - 1, 0); end if;
  return prev.tier;
end $$;

create function set_tier() returns trigger language plpgsql security definer set search_path = public as $$
begin new.tier := my_tier(new.player, new.lang); return new; end $$;
create trigger scores_tier before insert on scores for each row execute function set_tier();

drop function leaderboard(uuid, text);
create function leaderboard(p_player uuid, p_lang text)
returns table(pos bigint, name text, xp int, me boolean, tier int)
language sql security definer set search_path = public as $$
  select * from (
    select rank() over (order by s.xp desc) as pos, s.name, s.xp, s.player = p_player as me, s.tier
    from scores s where s.lang = p_lang and s.week = date_trunc('week', now() at time zone 'utc')::date
      and s.tier = my_tier(p_player, p_lang)
  ) t where pos <= 20 or me order by pos limit 25;
$$;
