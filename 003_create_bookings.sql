-- Create bookings table
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  tenant_id uuid not null references auth.users(id) on delete cascade,
  landlord_id uuid not null references auth.users(id) on delete cascade,
  move_in_date date not null,
  move_out_date date,
  monthly_rent integer not null,
  status text check (status in ('pending', 'approved', 'rejected', 'active', 'completed', 'cancelled')) default 'pending',
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.bookings enable row level security;

-- RLS Policies for bookings
create policy "Users can view their own bookings"
  on public.bookings for select
  using (auth.uid() = tenant_id or auth.uid() = landlord_id);

create policy "Tenants can create bookings"
  on public.bookings for insert
  with check (auth.uid() = tenant_id);

create policy "Landlords and tenants can update their bookings"
  on public.bookings for update
  using (auth.uid() = tenant_id or auth.uid() = landlord_id);

create policy "Tenants can cancel their bookings"
  on public.bookings for delete
  using (auth.uid() = tenant_id and status = 'pending');

-- Create indexes
create index if not exists bookings_tenant_idx on public.bookings(tenant_id);
create index if not exists bookings_landlord_idx on public.bookings(landlord_id);
create index if not exists bookings_listing_idx on public.bookings(listing_id);
create index if not exists bookings_status_idx on public.bookings(status);
