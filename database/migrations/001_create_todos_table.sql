-- Create todos table with user_id for multi-user support
create table if not exists todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null,
  label text not null check (label in ('İş', 'Kişisel', 'Finans', 'Diğer')),
  background_color text not null default '#FFF9E6',
  is_pinned boolean default false,
  items jsonb default '[]',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  -- Foreign key to auth.users
  constraint todos_user_id_fkey foreign key (user_id) references auth.users(id) on delete cascade
);

-- Create index for faster user queries
create index if not exists idx_todos_user_id on todos(user_id);

-- Create index for pinned todos
create index if not exists idx_todos_is_pinned on todos(is_pinned);

-- Enable RLS (Row Level Security)
alter table todos enable row level security;

-- RLS Policy: Users can only see their own todos
create policy "Users can see their own todos"
  on todos for select
  using (auth.uid() = user_id);

-- RLS Policy: Users can only insert their own todos
create policy "Users can insert their own todos"
  on todos for insert
  with check (auth.uid() = user_id);

-- RLS Policy: Users can only update their own todos
create policy "Users can update their own todos"
  on todos for update
  using (auth.uid() = user_id);

-- RLS Policy: Users can only delete their own todos
create policy "Users can delete their own todos"
  on todos for delete
  using (auth.uid() = user_id);

-- Create function to update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Create trigger for updated_at
create trigger update_todos_updated_at before update on todos
  for each row execute function update_updated_at_column();
