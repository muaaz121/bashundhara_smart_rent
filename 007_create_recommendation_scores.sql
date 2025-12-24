-- Create recommendation scores table (for AI recommendations)
create table if not exists public.recommendation_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  score decimal(5,4) not null, -- 0.0000 to 1.0000
  reason text, -- explanation of why recommended
  created_at timestamp with time zone default now(),
  unique(user_id, listing_id)
);

-- Enable RLS
alter table public.recommendation_scores enable row level security;

-- RLS Policies
create policy "Users can view their own recommendation scores"
  on public.recommendation_scores for select
  using (auth.uid() = user_id);

-- Service role handles inserts
create policy "Service role can insert recommendations"
  on public.recommendation_scores for insert
  with check (true);

-- Create indexes
create index if not exists rec_scores_user_idx on public.recommendation_scores(user_id);
create index if not exists rec_scores_listing_idx on public.recommendation_scores(listing_id);
create index if not exists rec_scores_score_idx on public.recommendation_scores(score desc);
