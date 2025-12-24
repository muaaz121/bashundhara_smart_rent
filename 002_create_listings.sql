-- Create listings table
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  landlord_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null,
  property_type text check (property_type in ('apartment', 'studio', 'single_room', 'shared_room')) not null,
  block text check (block in ('A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M')) not null,
  road text not null,
  floor_number integer,
  total_bedrooms integer not null,
  total_bathrooms integer not null,
  size_sqft integer,
  price_per_month integer not null,
  is_available boolean default true,
  amenities text[], -- gym, pool, parking, etc.
  images text[], -- array of image URLs
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.listings enable row level security;

-- RLS Policies for listings
create policy "Anyone can view available listings"
  on public.listings for select
  using (is_available = true or landlord_id = auth.uid());

create policy "Landlords can insert their own listings"
  on public.listings for insert
  with check (auth.uid() = landlord_id);

create policy "Landlords can update their own listings"
  on public.listings for update
  using (auth.uid() = landlord_id);

create policy "Landlords can delete their own listings"
  on public.listings for delete
  using (auth.uid() = landlord_id);

-- Create indexes for better query performance
create index if not exists listings_block_idx on public.listings(block);
create index if not exists listings_property_type_idx on public.listings(property_type);
create index if not exists listings_price_idx on public.listings(price_per_month);
create index if not exists listings_landlord_idx on public.listings(landlord_id);
