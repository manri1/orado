create table if not exists player_progress (
  id uuid primary key default gen_random_uuid(),
  player_name text not null,
  player_region text,
  completed_modules text[] default '{}',
  quiz_score int,
  updated_at timestamptz default now()
);

create table if not exists match_rounds (
  id bigserial primary key,
  calc_mode text check (calc_mode in ('double', 'single')),
  is_official_rule boolean generated always as (calc_mode = 'double') stored,
  winner_side text check (winner_side in ('merah', 'biru')),
  points int not null,
  scenario text not null,
  created_at timestamptz default now()
);