# Quick SQL Editor Guide for Hackathon

Access: **Supabase Dashboard → Database → SQL Editor → New Query**

---

## 1. Create Tables

```sql
create table your_table_name (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  content text,
  created_at timestamp with time zone default now() not null
);

-- Enable Row Level Security
alter table your_table_name enable row level security;
```

---

## 2. Add RLS Policies

```sql
-- Public read access
create policy "Anyone can view"
  on your_table_name for select
  using ( true );

-- Users can insert their own data
create policy "Users can insert own data"
  on your_table_name for insert
  with check ( auth.uid() = user_id );

-- Users can update/delete their own data
create policy "Users can update own data"
  on your_table_name for update
  using ( auth.uid() = user_id );

create policy "Users can delete own data"
  on your_table_name for delete
  using ( auth.uid() = user_id );
```

**Common patterns:**
- `true` = everyone can access
- `auth.uid() = user_id` = only your own data
- `published = true` = only published content

---

## 3. Create Storage Buckets

```sql
-- Create bucket (run in SQL Editor)
insert into storage.buckets (id, name, public)
values ('bucket-name', 'bucket-name', true);

-- Add storage policies
create policy "Public access"
  on storage.objects for select
  using ( bucket_id = 'bucket-name' );

create policy "Authenticated upload"
  on storage.objects for insert
  with check (
    bucket_id = 'bucket-name'
    AND auth.role() = 'authenticated'
  );

create policy "Users can update own files"
  on storage.objects for update
  using (
    bucket_id = 'bucket-name'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
```

---

## 4. Auto-Update Timestamps

```sql
-- Create trigger function (only once)
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Add to your table
create trigger on_table_updated
  before update on your_table_name
  for each row execute procedure handle_updated_at();
```

---

## 5. Drop/Modify Tables

```sql
-- Remove policies first
drop policy "policy_name" on table_name;

-- Drop table
drop table table_name cascade;

-- Add column
alter table table_name add column new_column text;

-- Remove column
alter table table_name drop column column_name;
```

---

## 6. Edge Functions (CLI)

```bash
# Create function
cd webthon
supabase functions new my-function

# Deploy
supabase functions deploy my-function

# Set secrets
supabase secrets set MY_SECRET=value
```

**Example function** (supabase/functions/my-function/index.ts):
```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { name } = await req.json()
  return new Response(
    JSON.stringify({ message: `Hello ${name}!` }),
    { headers: { "Content-Type": "application/json" } }
  )
})
```

**Call from frontend:**
```typescript
const { data, error } = await supabase.functions.invoke('my-function', {
  body: { name: 'World' }
})
```

---

## Quick Tips

1. **Always enable RLS** on new tables: `alter table name enable row level security;`
2. **Test policies** in SQL Editor before deploying
3. **Use transactions** for multiple operations:
   ```sql
   begin;
   -- your queries
   commit;
   -- or rollback;
   ```
4. **View existing policies**: Database → Tables → [Table] → Policies tab
5. **Check logs**: Logs & Analytics for debugging

---

## Remove Test Data

```sql
-- Delete test rows
delete from table_name where condition;

-- Drop test table
drop table if exists posts cascade;

-- Remove test policies
drop policy if exists "policy_name" on table_name;
```
