-- Function to calculate average rating for a listing
create or replace function public.get_listing_average_rating(listing_uuid uuid)
returns decimal(3,2)
language sql
stable
as $$
  select coalesce(avg(rating)::decimal(3,2), 0.00)
  from public.reviews
  where listing_id = listing_uuid;
$$;

-- Function to get recommended listings for a user
create or replace function public.get_recommended_listings(user_uuid uuid, limit_count integer default 10)
returns table (
  listing_id uuid,
  title text,
  block text,
  price_per_month integer,
  score decimal(5,4),
  reason text
)
language sql
stable
as $$
  select 
    l.id as listing_id,
    l.title,
    l.block,
    l.price_per_month,
    rs.score,
    rs.reason
  from public.recommendation_scores rs
  join public.listings l on l.id = rs.listing_id
  where rs.user_id = user_uuid
    and l.is_available = true
  order by rs.score desc
  limit limit_count;
$$;

-- Function to search listings with filters
create or replace function public.search_listings(
  search_block text default null,
  search_property_type text default null,
  min_price integer default null,
  max_price integer default null,
  min_bedrooms integer default null
)
returns setof public.listings
language sql
stable
as $$
  select *
  from public.listings
  where is_available = true
    and (search_block is null or block = search_block)
    and (search_property_type is null or property_type = search_property_type)
    and (min_price is null or price_per_month >= min_price)
    and (max_price is null or price_per_month <= max_price)
    and (min_bedrooms is null or total_bedrooms >= min_bedrooms)
  order by created_at desc;
$$;
