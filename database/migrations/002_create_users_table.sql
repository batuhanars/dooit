-- Create users table for extended user information
create table if not exists users (
  id uuid primary key,
  email text unique,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  -- Foreign key to auth.users
  constraint users_id_fkey foreign key (id) references auth.users(id) on delete cascade
);

-- Enable RLS
alter table users enable row level security;

-- RLS Policy: Users can see their own profile
create policy "Users can see their own profile"
  on users for select
  using (auth.uid() = id);

-- RLS Policy: Users can update their own profile
create policy "Users can update their own profile"
  on users for update
  using (auth.uid() = id);

-- RLS Policy: Users can insert their own profile
create policy "Users can insert their own profile"
  on users for insert
  with check (auth.uid() = id);

-- Create trigger for updated_at
create trigger update_users_updated_at before update on users
  for each row execute function update_updated_at_column();

-- Function to handle new user signup (auto-create user record)
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to auto-create user record when new user signs up
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
