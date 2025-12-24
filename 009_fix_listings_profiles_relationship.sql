-- Add foreign key constraint from listings to profiles
-- First, we need to ensure landlord_id references profiles instead of auth.users
-- Since profiles.id references auth.users.id, this creates the relationship chain

-- Drop the existing foreign key constraint
alter table public.listings 
  drop constraint if exists listings_landlord_id_fkey;

-- Add new foreign key constraint to profiles
alter table public.listings
  add constraint listings_landlord_id_fkey 
  foreign key (landlord_id) 
  references public.profiles(id) 
  on delete cascade;

-- Add index for better join performance
create index if not exists listings_landlord_profile_idx on public.listings(landlord_id);
