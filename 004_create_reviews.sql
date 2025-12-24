-- Create reviews table
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  reviewer_id uuid not null references auth.users(id) on delete cascade,
  rating integer check (rating >= 1 and rating <= 5) not null,
  comment text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  unique(booking_id) -- One review per booking
);

-- Enable RLS
alter table public.reviews enable row level security;

-- RLS Policies for reviews
create policy "Anyone can view reviews"
  on public.reviews for select
  using (true);

create policy "Tenants can create reviews for their completed bookings"
  on public.reviews for insert
  with check (
    auth.uid() = reviewer_id 
    and exists (
      select 1 from public.bookings 
      where id = booking_id 
      and tenant_id = auth.uid() 
      and status = 'completed'
    )
  );

create policy "Reviewers can update their own reviews"
  on public.reviews for update
  using (auth.uid() = reviewer_id);

create policy "Reviewers can delete their own reviews"
  on public.reviews for delete
  using (auth.uid() = reviewer_id);

-- Create indexes
create index if not exists reviews_listing_idx on public.reviews(listing_id);
create index if not exists reviews_reviewer_idx on public.reviews(reviewer_id);
