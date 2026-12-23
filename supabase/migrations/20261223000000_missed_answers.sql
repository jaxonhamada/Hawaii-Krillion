-- Missed answers: guesses that players say should have counted.
--
-- Tables live in the private schema `game`, which the API does not expose.
-- The browser can only call the `public` functions granted to `anon` below.

create schema if not exists game;
revoke all on schema game from public;

create table game.missed_answers (
  prompt     text not null,               -- the question, as written in prompts.js
  answer_key text not null,               -- the answer as game.js normalises it, so spellings group together
  player     uuid not null,               -- random id kept in the player's browser
  answer     text not null,               -- the answer as typed
  created_at timestamptz not null default now(),
  primary key (prompt, answer_key, player)
);
create index missed_answers_player_day on game.missed_answers (player, created_at);
create index missed_answers_created on game.missed_answers (created_at);
alter table game.missed_answers enable row level security;

-- What has been decided about each gap. Anything without a row here is still open.
create table game.missed_answer_reviews (
  prompt      text not null,
  answer_key  text not null,
  decision    text not null check (decision in ('added', 'rejected')),
  note        text,
  reviewed_at timestamptz not null default now(),
  primary key (prompt, answer_key)
);
alter table game.missed_answer_reviews enable row level security;

-- The list to work from: open gaps, most requested first.
create view game.missed_answer_list with (security_invoker = true) as
select m.prompt,
       mode() within group (order by m.answer) as answer,
       count(*)          as players,
       min(m.created_at) as first_sent,
       max(m.created_at) as last_sent,
       m.answer_key
from game.missed_answers m
where not exists (
  select 1 from game.missed_answer_reviews r
  where r.prompt = m.prompt and r.answer_key = m.answer_key
)
group by m.prompt, m.answer_key
order by players desc, last_sent desc;

-- Called by the "That should count" button. Sending the same answer twice does nothing.
-- Returns 'ok', or 'limit' when the player or the whole game has sent too many today.
create function public.report_missed_answer(
  p_player uuid, p_prompt text, p_answer text, p_answer_key text
) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_answer text := btrim(regexp_replace(p_answer, '[[:cntrl:][:space:]]+', ' ', 'g'));
  v_prompt text := btrim(p_prompt);
begin
  if p_player is null
     or v_prompt is null or char_length(v_prompt) not between 3 and 200
     or v_answer is null or char_length(v_answer) not between 2 and 80
     or p_answer_key is null or p_answer_key !~ '^[a-z0-9]{2,80}$' then
    raise exception 'invalid answer' using errcode = '22023';
  end if;

  -- Player ids are made up by the browser, so the whole-game cap is what protects the free database.
  if (select count(*) from game.missed_answers
      where player = p_player and created_at > now() - interval '1 day') >= 100
     or (select count(*) from game.missed_answers
         where created_at > now() - interval '1 day') >= 20000 then
    return 'limit';
  end if;

  insert into game.missed_answers (prompt, answer_key, player, answer)
  values (v_prompt, p_answer_key, p_player, v_answer)
  on conflict do nothing;
  return 'ok';
end $$;

revoke all on function public.report_missed_answer(uuid, text, text, text) from public;
grant execute on function public.report_missed_answer(uuid, text, text, text) to anon, authenticated;
