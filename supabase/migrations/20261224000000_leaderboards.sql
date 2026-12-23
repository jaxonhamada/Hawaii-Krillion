-- Leaderboards for Kamaʻāina: daily players, island against island, school against school.
-- Plain Postgres, written for Supabase. The page can call only the three boards_* functions
-- at the bottom; it can't read or write a table.
--
-- What is stored about a player: a scrambled random key, the name they typed, an island
-- and, if they pick one, a school. No email, age or answers.
-- Scores are deleted after 35 days, and so are players with no scores left.

create schema if not exists game;
revoke all on schema game from public;

create table game.board_islands (id text primary key);
insert into game.board_islands values
  ('hawaii'), ('maui'), ('lanai'), ('molokai'), ('oahu'), ('kauai'), ('niihau'), ('away');

create table game.board_schools (id text primary key);
insert into game.board_schools values
  ('aiea'), ('academy-pacific'), ('american-renaissance'), ('anuenue'), ('assets'), ('campbell'), ('castle'), ('damien'),
  ('dreamhouse'), ('farrington'), ('friendship'), ('hakipuu'), ('halau-ku-mana'), ('hanalani'), ('hba'), ('hma'),
  ('hsdb'), ('waldorf'), ('iolani'), ('ipa'), ('kahuku'), ('kailua'), ('kaimuki'), ('kaimuki-christian'),
  ('kaiser'), ('kalaheo'), ('kalani'), ('kamaile'), ('kamakau'), ('ks-kapalama'), ('kapolei'), ('kapolei-charter'),
  ('la-pietra'), ('lanakila'), ('le-jardin'), ('leilehua'), ('lutheran'), ('maryknoll'), ('mckinley'), ('mid-pacific'),
  ('mililani'), ('moanalua'), ('nanakuli'), ('olomana'), ('pacific-buddhist'), ('pearl-city'), ('punahou'), ('radford'),
  ('roosevelt'), ('sacred-hearts'), ('st-andrews'), ('st-francis'), ('st-louis'), ('uls'), ('varsity'), ('waialua'),
  ('waianae'), ('waipahu'), ('christian-liberty'), ('connections'), ('ehunuikaimalino'), ('haas'), ('hilo'), ('honokaa'),
  ('hpa'), ('hualalai'), ('kanu'), ('kau'), ('ke-ana-laahana'), ('keaau'), ('kealakehe'), ('kohala'),
  ('konawaena'), ('ks-hawaii'), ('kua-o-ka-la'), ('laupahoehoe'), ('makua-lani'), ('nawahi'), ('pahoa'), ('parker'),
  ('st-joseph'), ('waiakea'), ('whea'), ('baldwin'), ('hana'), ('kaahumanu-hou'), ('kihei-charter'), ('king-kekaulike'),
  ('ks-maui'), ('kulanihakoi'), ('lahainaluna'), ('maui-high'), ('maui-prep'), ('seabury'), ('st-anthony'), ('lanai-high'),
  ('molokai-high'), ('island-school'), ('kahili'), ('kanuikapono'), ('kapaa'), ('kauai-high'), ('kawaikini'), ('kekaha-niihau'),
  ('kula-aupuni'), ('waimea'), ('niihau-school'), ('hta'), ('thompson'), ('youth-challenge');

create table game.board_players (
  key_hash   bytea primary key,             -- SHA-256 of the random key kept in the player's browser
  name       text not null,                 -- as typed, after game.board_clean_name
  island     text not null references game.board_islands,
  school     text references game.board_schools,
  hidden     boolean not null default false -- set to true to take a cheater or a bad name off every board
);

-- The crew is copied onto each score, so changing crews affects the next voyage, not past ones.
create table game.board_scores (
  day        integer not null,
  key_hash   bytea not null references game.board_players on delete cascade,
  points     smallint not null,
  island     text not null references game.board_islands,
  school     text references game.board_schools,
  primary key (day, key_hash)
);
create index on game.board_scores (key_hash);

alter table game.board_islands enable row level security;
alter table game.board_schools enable row level security;
alter table game.board_players enable row level security;
alter table game.board_scores  enable row level security;

-- Words that can't be in a name. Names here are often Hawaiian, Japanese or Filipino, so a word
-- is matched anywhere only if it's never part of a real name. The rest must stand alone:
-- that keeps Fukuda, Matsushita, Yoshitaka, Dickson and Cockett. Add words with an insert.
create table game.board_blocked_words (word text primary key, anywhere boolean not null);
alter table game.board_blocked_words enable row level security;
insert into game.board_blocked_words
select w, true from unnest(string_to_array(
  'fuck,phuck,fuq,nigger,nigga,faggot,cunt,bitch,biatch,pussy,asshole,whore,slut,blowjob,handjob,porn,hitler,retard,molest,jizz,dildo,vagina,wetback,beaner,tranny,childsex,killyourself,shithead,bullshit,dipshit', ',')) w
union all
select w, false from unnest(string_to_array(
  'rapist,fuk,fuker,fukin,fukyou,fck,fcker,fcku,fku,stfu,gtfo,wtf,shit,shitty,shits,shyt,dick,dicks,dickhead,cock,cocks,cocksucker,penis,cum,cums,cumming,anal,anus,tits,titties,boob,boobs,boner,sex,sexy,sexx,nude,nudes,nazi,kkk,rape,raped,raper,fag,fags,dyke,homo,gook,chink,jap,japs,kike,spic,coon,negro,niga,nig,ass,asses,dumbass,jackass,fatass,kys,suicide,pedo,pedophile,puta,puto,pendejo,hoes,thot,milf,twat,wank,wanker,semen,sperm,orgasm,ule,kohe,isis', ',')) w;

-- Tidies a typed name, or returns null if it can't be used.
create function game.board_clean_name(p_name text) returns text
language plpgsql stable set search_path = '' as $$
declare
  v_name text := btrim(regexp_replace(normalize(p_name, NFC), '[[:space:]]+', ' ', 'g'));
  v_flat text;
  v_leet text;
  v_joined text;
  v_words text[];
begin
  -- 2 to 20 letters, numbers, spaces and - _ . ' marks, with no phone-length run of digits.
  if v_name is null or char_length(v_name) not between 2 and 20
     or v_name !~ '^[A-Za-z0-9À-ÖØ-öø-ɏʻʼ‘’''._ -]+$' or v_name !~ '[A-Za-zÀ-ÖØ-öø-ɏ]'
     or regexp_replace(v_name, '[^0-9]', '', 'g') ~ '[0-9]{7}' then
    return null;
  end if;
  -- Compare without accents, ʻokina, look-alike numbers or stretched letters.
  v_flat := lower(regexp_replace(normalize(v_name, NFD), '[\u0300-\u036f''ʻʼ‘’]', '', 'g'));
  v_flat := regexp_replace(v_flat, '([a-z])\1{2,}', '\1', 'g');
  v_leet := translate(regexp_replace(v_flat, '\m[0-9]+\M', ' ', 'g'), '013457', 'oieast');
  v_words := regexp_split_to_array(v_leet, '[^a-z]+')                                     -- sh1t
          || regexp_split_to_array(regexp_replace(v_flat, '[0-9]+', ' ', 'g'), '[^a-z]+'); -- shit69
  v_joined := regexp_replace(v_leet, '[^a-z]', '', 'g');
  if v_leet ~ '^([^a-z]*\m[a-z]\M)+[^a-z]*$' then v_words := v_words || v_joined; end if;  -- s h i t
  if exists (select 1 from game.board_blocked_words b, unnest(v_words) w
             where w = b.word or b.anywhere and (position(b.word in w) > 0 or position(b.word in v_joined) > 0)) then
    return null;
  end if;
  return v_name;
end
$$;

-- Day 1 is 2026-12-20. A new voyage starts at each player's own midnight, so a day is
-- open while it is that date anywhere on Earth (UTC-12 to UTC+14).
create function game.board_day_is_open(p_day integer) returns boolean
language sql stable set search_path = '' as $$
  select date '2026-12-20' + (p_day - 1)
    between ((now() at time zone 'utc') - interval '12 hours')::date
        and ((now() at time zone 'utc') + interval '14 hours')::date
$$;

-- One day's crew scores. A crew is ranked once 5 people have played for it that day.
--   Islands: the average of everyone's score, so a small island can beat Oʻahu.
--   Schools: the average of the best 5, so a new player never drags a school down.
create function game.board_crew_day(p_kind text, p_day integer)
returns table (crew text, players integer, points numeric)
language sql stable set search_path = '' as $$
  with s as (
    select case p_kind when 'school' then sc.school else sc.island end as crew, sc.points,
           row_number() over (
             partition by case p_kind when 'school' then sc.school else sc.island end
             order by sc.points desc) as place
    from game.board_scores sc join game.board_players p using (key_hash)
    where sc.day = p_day and not p.hidden
  )
  select s.crew, count(*)::integer,
         case when count(*) >= 5 then
           round(avg(s.points) filter (where p_kind <> 'school' or s.place <= 5), 1) end
  from s where s.crew is not null group by s.crew
$$;

-- Weeks run Sunday to Saturday. A week's score adds up the crew's daily scores,
-- and a day with fewer than 5 players adds nothing.
create function game.board_crews(p_kind text, p_from integer, p_to integer) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', crew, 'players', players, 'points', points)
                            order by points desc nulls last, players desc, crew), '[]')
  from (
    select c.crew, max(c.players) as players, sum(c.points) as points
    from generate_series(p_from, p_to) d(day)
    cross join lateral game.board_crew_day(p_kind, d.day) c
    group by c.crew
  ) t
$$;

-- Post today's score. Points are worked out here from the 7 results (-1 is a miss, 0 to 4
-- are the tiers), and only a player's first score of the day counts.
create function public.boards_submit(
  p_key uuid, p_day integer, p_tiers integer[],
  p_name text, p_island text, p_school text default null
) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  v_hash bytea := sha256(convert_to(p_key::text, 'utf8'));
  v_name text := game.board_clean_name(p_name);
  v_points integer;
begin
  if p_key is null or p_day is null or not game.board_day_is_open(p_day) then
    raise exception 'day is not open';
  end if;
  if cardinality(p_tiers) is distinct from 7 or array_ndims(p_tiers) <> 1
     or exists (select 1 from unnest(p_tiers) t where t is null or t not between -1 and 4) then
    raise exception 'bad results';
  end if;
  if v_name is null then
    raise exception 'name not allowed' using errcode = '22023';
  end if;
  -- Keys are made up by the browser, so a whole-game cap is what protects the free database.
  if (select count(*) from game.board_scores where day = p_day) >= 20000 then
    raise exception 'too many scores today';
  end if;
  select sum(case t when 0 then 10 when 1 then 30 when 2 then 60 when 3 then 85 when 4 then 100 else 0 end)
    into v_points from unnest(p_tiers) t;

  insert into game.board_players as p (key_hash, name, island, school)
  values (v_hash, v_name, p_island, p_school)
  on conflict (key_hash) do update
    set name = excluded.name, island = excluded.island, school = excluded.school;

  insert into game.board_scores (day, key_hash, points, island, school)
  values (p_day, v_hash, v_points, p_island, p_school)
  on conflict do nothing;

  delete from game.board_scores where day < p_day - 35;
  delete from game.board_players p
    where not exists (select 1 from game.board_scores s where s.key_hash = p.key_hash) and not p.hidden;

  return jsonb_build_object('ok', true);
end
$$;

-- Everything the boards screen shows for one day. With p_island, the player list covers only
-- that island; without it, everyone. Schools are never shown beside a player.
create function public.boards_read(p_day integer, p_key uuid default null, p_island text default null) returns jsonb
language sql stable security definer set search_path = '' as $$
  with ranked as (
    select s.key_hash, s.points, s.island, p.name,
           rank() over (order by s.points desc) as place,
           s.key_hash = sha256(convert_to(p_key::text, 'utf8')) as me
    from game.board_scores s join game.board_players p using (key_hash)
    where s.day = p_day and not p.hidden and (p_island is null or s.island = p_island)
  ), listed as (
    select * from ranked order by place, me desc nulls last, key_hash limit 20
  )
  select jsonb_build_object(
    'total', (select count(*) from ranked),
    'players', coalesce((
      select jsonb_agg(jsonb_build_object('place', place, 'points', points, 'island', island,
               'name', name, 'me', coalesce(me, false))
             order by place, me desc nulls last, key_hash)
      from (select * from listed union select * from ranked where me) t), '[]'),
    'islands', jsonb_build_object('day', game.board_crews('island', p_day, p_day),
                                  'week', game.board_crews('island', p_day - (p_day - 1) % 7, p_day)),
    'schools', jsonb_build_object('day', game.board_crews('school', p_day, p_day),
                                  'week', game.board_crews('school', p_day - (p_day - 1) % 7, p_day)))
$$;

-- Leave the boards: deletes the player and every score they posted.
create function public.boards_leave(p_key uuid) returns void
language sql volatile security definer set search_path = '' as $$
  delete from game.board_players where key_hash = sha256(convert_to(p_key::text, 'utf8'))
$$;

revoke all on function game.board_clean_name, game.board_day_is_open, game.board_crew_day, game.board_crews from public;
revoke all on function public.boards_submit, public.boards_read, public.boards_leave from public;
grant execute on function public.boards_submit, public.boards_read, public.boards_leave to anon;
