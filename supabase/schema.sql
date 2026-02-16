-- Create tables for Jajanote

-- Enable UUID extension if not already enabled
create extension if not exists "uuid-ossp";

-- USERS PROFILE
create type user_role as enum ('seller', 'maker');

create table public.users_profile (
  id uuid references auth.users not null primary key,
  full_name text,
  phone text,
  username text unique,
  role user_role,
  paguyuban text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.users_profile enable row level security;

-- Policies (Simple public read for prototype, or authenticated only)
create policy "Public profiles are viewable by everyone." on public.users_profile for select using (true);
create policy "Users can insert their own profile." on public.users_profile for insert with check (auth.uid() = id);
create policy "Users can update their own profile." on public.users_profile for update using (auth.uid() = id);

-- PRODUCTS
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  maker_id uuid references public.users_profile(id) not null,
  title text not null,
  image_url text,
  base_price numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.products enable row level security;

create policy "Products are viewable by everyone." on public.products for select using (true);
create policy "Makers can insert their own products." on public.products for insert with check (auth.uid() = maker_id);
create policy "Makers can update their own products." on public.products for update using (auth.uid() = maker_id);

-- TRANSACTIONS
create table public.transactions (
  id uuid default uuid_generate_v4() primary key,
  maker_id uuid references public.users_profile(id) not null,
  seller_id uuid references public.users_profile(id), -- Nullable if not yet assigned? Or required.
  product_id uuid references public.products(id) not null,
  qty_sent int default 0,
  qty_remaining int default 0,
  price_per_item numeric not null,
  transaction_date date default CURRENT_DATE,
  status text default 'pending', -- pending, completed, cancelled
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.transactions enable row level security;

create policy "Users can view their own transactions." on public.transactions for select using (auth.uid() = maker_id or auth.uid() = seller_id);
create policy "Makers can create transactions." on public.transactions for insert with check (auth.uid() = maker_id);
