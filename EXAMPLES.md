# Example Code Structure

This project uses a **feature-based architecture** - a modern, scalable approach where each feature contains all its related code (components, hooks, types) in one place.

---

## Project Structure

```
webthon/src/
├── components/          # Shared/global components
│   └── AuthComponent.tsx
├── contexts/           # Global state/contexts
│   └── AuthContext.tsx
├── lib/               # Configuration & utilities
│   └── supabase.ts
├── features/          # Feature modules (main code goes here)
│   ├── posts/
│   │   ├── components/
│   │   │   ├── PostList.tsx
│   │   │   └── CreatePostForm.tsx
│   │   ├── hooks/
│   │   │   └── usePosts.ts
│   │   └── types/
│   │       └── index.ts
│   └── profile/
│       ├── components/
│       │   └── ProfileCard.tsx
│       ├── hooks/
│       │   └── useProfile.ts
│       └── types/
│           └── index.ts
├── App.tsx
└── main.tsx
```

---

## Example Features Included

### 1. **Posts Feature** (CRUD with Realtime)

Full-featured example showing Create, Read, Update, Delete operations with realtime subscriptions.

**Files:**
- [features/posts/types/index.ts](webthon/src/features/posts/types/index.ts) - TypeScript interfaces
- [features/posts/hooks/usePosts.ts](webthon/src/features/posts/hooks/usePosts.ts) - Business logic & Supabase calls
- [features/posts/components/PostList.tsx](webthon/src/features/posts/components/PostList.tsx) - Display posts
- [features/posts/components/CreatePostForm.tsx](webthon/src/features/posts/components/CreatePostForm.tsx) - Create new posts

**What it demonstrates:**
- ✅ Fetching data with joins (posts + profiles)
- ✅ Creating new records
- ✅ Updating records
- ✅ Deleting records
- ✅ Realtime subscriptions (live updates)
- ✅ Loading states
- ✅ Error handling
- ✅ User-specific queries

### 2. **Profile Feature** (User Profile with File Upload)

Shows how to manage user profiles with avatar uploads.

**Files:**
- [features/profile/types/index.ts](webthon/src/features/profile/types/index.ts) - Profile types
- [features/profile/hooks/useProfile.ts](webthon/src/features/profile/hooks/useProfile.ts) - Profile logic + storage
- [features/profile/components/ProfileCard.tsx](webthon/src/features/profile/components/ProfileCard.tsx) - Display profile

**What it demonstrates:**
- ✅ Fetching user profile
- ✅ Updating profile data
- ✅ File upload to Supabase Storage
- ✅ Getting public URLs
- ✅ Avatar display

---

## How to Use These Examples

### Option 1: Copy the Pattern (Recommended for Hackathon)

```bash
# Create new feature
mkdir -p src/features/your-feature/{components,hooks,types}

# Copy the structure from posts or profile
# Then modify for your use case
```

### Option 2: Use the Examples Directly

The `posts` table already exists in your database. You can:

1. **Import components in your App.tsx:**
```typescript
import { PostList } from './features/posts/components/PostList'
import { CreatePostForm } from './features/posts/components/CreatePostForm'
import { ProfileCard } from './features/profile/components/ProfileCard'

function App() {
  return (
    <Container>
      <ProfileCard />
      <CreatePostForm />
      <PostList />
    </Container>
  )
}
```

2. **Test it immediately** - The database and RLS policies are already set up!

---

## Creating Your Own Feature

### Step 1: Create Folder Structure

```bash
cd webthon/src
mkdir -p features/your-feature/{components,hooks,types}
```

### Step 2: Define Types

**File:** `features/your-feature/types/index.ts`

```typescript
export interface YourData {
  id: string
  user_id: string
  name: string
  created_at: string
}

export interface CreateYourDataInput {
  name: string
}
```

### Step 3: Create Hook (Business Logic)

**File:** `features/your-feature/hooks/useYourFeature.ts`

```typescript
import { useState, useEffect } from 'react'
import { supabase } from '../../../lib/supabase'
import type { YourData, CreateYourDataInput } from '../types'

export function useYourFeature() {
  const [data, setData] = useState<YourData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const { data } = await supabase
      .from('your_table')
      .select('*')

    if (data) setData(data)
    setLoading(false)
  }

  const createData = async (input: CreateYourDataInput) => {
    const { data: { user } } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from('your_table')
      .insert({ ...input, user_id: user?.id })
      .select()
      .single()

    return { data, error }
  }

  return { data, loading, createData }
}
```

### Step 4: Create Component

**File:** `features/your-feature/components/YourComponent.tsx`

```typescript
import { useYourFeature } from '../hooks/useYourFeature'
import { Box, Typography, CircularProgress } from '@mui/material'

export function YourComponent() {
  const { data, loading } = useYourFeature()

  if (loading) return <CircularProgress />

  return (
    <Box>
      {data.map(item => (
        <Typography key={item.id}>{item.name}</Typography>
      ))}
    </Box>
  )
}
```

### Step 5: Use in App

```typescript
import { YourComponent } from './features/your-feature/components/YourComponent'
```

---

## Common Patterns Reference

### Fetch Data
```typescript
const { data, error } = await supabase
  .from('table_name')
  .select('*')
```

### Insert Data
```typescript
const { data, error } = await supabase
  .from('table_name')
  .insert({ field: 'value' })
  .select()
  .single()
```

### Update Data
```typescript
const { data, error } = await supabase
  .from('table_name')
  .update({ field: 'new_value' })
  .eq('id', recordId)
  .select()
  .single()
```

### Delete Data
```typescript
const { error } = await supabase
  .from('table_name')
  .delete()
  .eq('id', recordId)
```

### Join Tables
```typescript
const { data } = await supabase
  .from('posts')
  .select(`
    *,
    profiles (username, avatar_url)
  `)
```

### Upload File
```typescript
const { data, error } = await supabase.storage
  .from('bucket-name')
  .upload('path/filename.jpg', file)
```

### Realtime Subscribe
```typescript
const channel = supabase
  .channel('channel-name')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'table_name'
  }, (payload) => {
    console.log('New data:', payload.new)
  })
  .subscribe()

// Cleanup
return () => supabase.removeChannel(channel)
```

---

## Why This Structure?

### ✅ Benefits:
1. **Co-location**: Related code stays together
2. **Scalability**: Easy to add new features without conflicts
3. **Team-friendly**: Multiple people can work on different features
4. **Clear boundaries**: Each feature is isolated
5. **Easy to delete**: Remove entire feature folder when not needed

### Common Alternatives:
1. **Component-based** (traditional):
   ```
   src/
   ├── components/
   ├── hooks/
   └── types/
   ```
   Good for small projects, harder to scale.

2. **Pages-based** (Next.js style):
   ```
   src/
   ├── app/
   │   ├── posts/
   │   └── profile/
   ```
   Good for page-heavy apps.

**For hackathons**: Feature-based is best - fast iteration, parallel work, clear organization.

---

## Quick Start Checklist

- [x] Database tables created (`profiles`, `posts`)
- [x] RLS policies applied
- [x] Example features ready to use:
  - [x] Posts (CRUD + Realtime)
  - [x] Profile (with file upload)
- [ ] **Your turn**: Create your own feature following the pattern!

---

## Delete Example Code (After Learning)

If you want to remove the example features after you've learned from them:

```bash
# Remove example features
rm -rf src/features/posts
rm -rf src/features/profile

# Or keep them as reference and just create new features alongside
```

To remove the `posts` table from database:
```sql
drop table if exists posts cascade;
```

---

## Need Help?

- Check [SQL_EDITOR_GUIDE.md](../SQL_EDITOR_GUIDE.md) for database operations
- Check [EMAIL_SETUP_TROUBLESHOOTING.md](../EMAIL_SETUP_TROUBLESHOOTING.md) for email issues
- Copy patterns from `features/posts/` or `features/profile/`
