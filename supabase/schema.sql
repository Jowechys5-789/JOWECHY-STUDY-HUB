-- Run this in the Supabase SQL Editor.

create table notes (
  id bigint generated always as identity primary key,
  subject text not null,
  title text not null,
  body text not null,
  created_at timestamptz default now()
);

create table papers (
  id bigint generated always as identity primary key,
  subject text not null,
  year int not null,
  file_path text not null
);

create table timetable (
  id bigint generated always as identity primary key,
  day text not null,
  start_time time not null,
  end_time time not null,
  course text not null,
  room text
);

create table quiz_questions (
  id bigint generated always as identity primary key,
  subject text not null,
  question text not null,
  options jsonb not null,
  answer_index int not null
);

create table progress (
  user_id uuid references auth.users on delete cascade,
  note_id bigint references notes on delete cascade,
  completed_at timestamptz default now(),
  primary key (user_id, note_id)
);

create table quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users on delete cascade default auth.uid(),
  subject text not null,
  score int not null,
  total int not null,
  created_at timestamptz default now()
);

-- Row Level Security: nothing is readable unless a policy allows it.
alter table notes enable row level security;
alter table papers enable row level security;
alter table timetable enable row level security;
alter table quiz_questions enable row level security;
alter table progress enable row level security;
alter table quiz_attempts enable row level security;

create policy "signed-in users read notes" on notes for select to authenticated using (true);
create policy "signed-in users read papers" on papers for select to authenticated using (true);
create policy "signed-in users read timetable" on timetable for select to authenticated using (true);
create policy "signed-in users read questions" on quiz_questions for select to authenticated using (true);

create policy "own progress" on progress for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own attempts read" on quiz_attempts for select to authenticated
  using (user_id = auth.uid());
create policy "own attempts insert" on quiz_attempts for insert to authenticated
  with check (user_id = auth.uid());

-- Hide the answers from students: they can read questions and options, but not answer_index.
revoke select on quiz_questions from anon, authenticated;
grant select (id, subject, question, options) on quiz_questions to authenticated;

-- Checks one answer on the server side without revealing the correct answer.
create or replace function check_answer(qid bigint, choice int)
returns boolean
language sql
security definer
set search_path = public
as $$
  select answer_index = choice from quiz_questions where id = qid;
$$;
revoke execute on function check_answer(bigint, int) from public;
grant execute on function check_answer(bigint, int) to authenticated;
