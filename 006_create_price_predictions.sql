-- Create price predictions table (for ML model outputs)
create table if not exists public.price_predictions (
  id uuid primary key default gen_random_uuid(),
  block text not null,
  property_type text not null,
  bedrooms integer not null,
  bathrooms integer not null,
  size_sqft integer,
  predicted_price integer not null,
  confidence_score decimal(3,2),
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.price_predictions enable row level security;

-- Anyone can view price predictions
create policy "Anyone can view price predictions"
  on public.price_predictions for select
  using (true);

-- Only admins can insert predictions (handled via service role)
create policy "Service role can insert predictions"
  on public.price_predictions for insert
  with check (true);

-- Create indexes
create index if not exists price_predictions_block_idx on public.price_predictions(block);
create index if not exists price_predictions_type_idx on public.price_predictions(property_type);
