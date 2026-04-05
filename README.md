# Todo App (MongoDB + Supabase)

## Supabase Setup

### Create Tables (Supabase)

Go to SQL Editor and run:

create table users (
  id bigint generated always as identity primary key,
  username text,
  password text
);

create table if not exists todos (
  id bigint generated always as identity primary key,
  text text,
  completed boolean default false,
  user_id bigint,
  created_at timestamp default now()
);