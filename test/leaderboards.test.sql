-- Run on an empty local Postgres, never on the live database:
--   psql -v ON_ERROR_STOP=1 -f test/leaderboards.test.sql
\set QUIET on
do $$ begin create role anon; exception when duplicate_object then null; end $$;
\ir ../supabase/migrations/20261224000000_leaderboards.sql
create function pg_temp.today() returns int language sql as $$ select (now() at time zone 'utc')::date - date '2026-12-20' + 1 $$;
create function pg_temp.k(i int) returns uuid language sql as $$ select ('00000000-0000-4000-8000-' || lpad(i::text, 12, '0'))::uuid $$;
grant usage on schema public to anon;
create temp table r (b jsonb); grant all on r to anon;
set role anon;
-- Six Kapaʻa players (700 down to 10), four Hilo players, all through the public function.
select public.boards_submit(pg_temp.k(1), pg_temp.today(), '{4,4,4,4,4,4,4}', 'Kai', 'kauai', 'kapaa') \g /dev/null
select public.boards_submit(pg_temp.k(i), pg_temp.today(), '{2,2,2,2,2,2,2}', case i when 2 then 'Hide me' else 'Kai' end, 'kauai', 'kapaa') from generate_series(2, 5) i \g /dev/null
select public.boards_submit(pg_temp.k(6), pg_temp.today(), '{0,-1,-1,-1,-1,-1,-1}', 'Kai', 'kauai', 'kapaa') \g /dev/null
select public.boards_submit(pg_temp.k(i), pg_temp.today(), '{3,3,3,3,3,3,3}', 'Kai', 'hawaii', 'hilo') from generate_series(7, 10) i \g /dev/null
-- A second try the same day must not raise a score or move it to another school, but does update the name.
select public.boards_submit(pg_temp.k(6), pg_temp.today(), '{4,4,4,4,4,4,4}', 'New name', 'hawaii', 'hilo') \g /dev/null
insert into r select public.boards_read(pg_temp.today(), pg_temp.k(6));
do $$
declare b jsonb := (select b from r); f text; n int := 0;
begin
  assert (b->>'total')::int = 10, 'total';
  assert b->'players'->0->>'points' = '700', 'top score';
  assert (select count(*) from jsonb_array_elements(b->'players') p where (p->>'me')::bool and p->>'points' = '10' and p->>'name' = 'New name') = 1, 'own row, first score kept';
  assert not b->'players'->0 ? 'school' and b::text not like '%key%', 'nothing private in the reply';
  assert b->'islands'->'day'->0->>'id' = 'kauai' and (b->'islands'->'day'->0->>'points')::numeric = 398.3, 'island average of all 6';
  assert b->'schools'->'day'->0->>'id' = 'kapaa' and (b->'schools'->'day'->0->>'points')::numeric = 476, 'school average of best 5';
  assert b->'schools'->'day'->1->>'id' = 'hilo' and b->'schools'->'day'->1->'points' = 'null', '4 players is not ranked';
  b := public.boards_read(pg_temp.today(), pg_temp.k(6), 'hawaii');
  assert (b->>'total')::int = 4 and b->'players'->0->>'place' = '1' and b->'players'->0->>'points' = '595', 'one island''s own board';
  assert (public.boards_read(pg_temp.today(), pg_temp.k(6), 'kauai')->>'total')::int = 6, 'score stays with the island it was posted for';
  foreach f in array array[
    $q$select public.boards_submit(pg_temp.k(20), pg_temp.today(), '{5,4,4,4,4,4,4}', 'Kai', 'maui')$q$,
    $q$select public.boards_submit(pg_temp.k(20), pg_temp.today(), '{4,4}', 'Kai', 'maui')$q$,
    $q$select public.boards_submit(pg_temp.k(20), pg_temp.today(), '{4,4,4,4,4,4,null}', 'Kai', 'maui')$q$,
    $q$select public.boards_submit(pg_temp.k(20), pg_temp.today() + 3, '{4,4,4,4,4,4,4}', 'Kai', 'maui')$q$,
    $q$select public.boards_submit(pg_temp.k(20), pg_temp.today() - 3, '{4,4,4,4,4,4,4}', 'Kai', 'maui')$q$,
    $q$select public.boards_submit(pg_temp.k(20), pg_temp.today(), '{4,4,4,4,4,4,4}', 'Kai', 'atlantis')$q$,
    $q$select public.boards_submit(pg_temp.k(20), pg_temp.today(), '{4,4,4,4,4,4,4}', 'x', 'maui')$q$,
    $q$select public.boards_submit(null, pg_temp.today(), '{4,4,4,4,4,4,4}', 'Kai', 'maui')$q$,
    $q$select * from game.board_players$q$, $q$select * from game.board_scores$q$,
    $q$select game.board_crews('school', 1, 2)$q$
  ] loop
    begin execute f; raise notice 'NOT REJECTED: %', f; exception when others then n := n + 1; end;
  end loop;
  assert n = 11, 'every bad call rejected, got ' || n;
end $$;
select public.boards_leave(pg_temp.k(1)) \g /dev/null
reset role;
do $$
declare n text;
begin
  foreach n in array array['Kai', 'Nāwahīokalani', 'ʻIwa 42', 'Uncle Bo', 'J.R.', 'Fukuda', 'Fuku', 'Matsushita', 'Yoshitaka', 'Dickson', 'Cockett', 'Kaputa', 'Ana L', 'Hoe Waʻa', 'Kai 455', 'Pukaʻi', 'Bass 808', 'Niña', 'Moana_96744'] loop
    assert game.board_clean_name(n) = n, 'should be allowed: ' || n;
  end loop;
  assert game.board_clean_name('  Aunty   Nani ') = 'Aunty Nani', 'spaces tidied';
  foreach n in array array['', 'K', '12345', 'shit', 'Sh1t', 'shit69', 's h i t', 'S.H.I.T', 'fuuuuck', 'F u c k', 'xXfuckXx', 'fück', 'a55', 'big dick', 'b1tch', 'call 808 555 1234', 'me@mail.com', '<b>hi</b>', 'hi/there', repeat('a', 21), E'Kai\u202Eevil', '😀😀'] loop
    assert game.board_clean_name(n) is null, 'should be blocked: ' || n;
  end loop;
  assert game.board_clean_name(null) is null, 'null name';
end $$;
do $$ begin
  assert (select count(*) from game.board_scores) = 9 and (select count(*) from game.board_players) = 9, 'leaving deletes player and score';
  update game.board_players set hidden = true where name = 'Hide me';
  assert (public.boards_read(pg_temp.today())->>'total')::int = 8, 'hidden players are off the board';
end $$;
\echo ok: leaderboards SQL
