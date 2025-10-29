# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Cal AI is a calorie and nutrition tracking application that allows users to log meals, track macronutrients, and monitor their daily calorie intake. The app uses AI-powered food analysis via Supabase Edge Functions.

**Tech Stack:**
- Frontend: Vite + React + TypeScript
- UI: shadcn-ui components + Tailwind CSS
- Backend: Supabase (PostgreSQL database, Authentication, Storage, Edge Functions)
- State Management: TanStack Query (React Query)
- Routing: React Router v6
- Form Handling: React Hook Form + Zod validation

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:8080)
npm run dev

# Build for production
npm run build

# Build for development mode
npm run build:dev

# Lint the codebase
npm run lint

# Preview production build
npm run preview
```

## Supabase Commands

```bash
# Start local Supabase (requires Docker)
npx supabase start

# Stop local Supabase
npx supabase stop

# Generate TypeScript types from database schema
npx supabase gen types typescript --local > src/integrations/supabase/types.ts

# Create a new migration
npx supabase migration new <migration_name>

# Apply migrations
npx supabase db push

# Deploy edge functions
npx supabase functions deploy <function_name>
```

## Architecture

### Project Structure

```
src/
├── components/
│   └── ui/              # shadcn-ui components (auto-generated, don't modify directly)
├── hooks/               # Custom React hooks
│   ├── useAuth.ts      # Authentication hook with sign up/in/out methods
│   └── use-toast.ts    # Toast notifications hook
├── integrations/
│   └── supabase/       # Supabase client and auto-generated types
│       ├── client.ts   # Supabase client instance
│       └── types.ts    # Database types (auto-generated)
├── lib/
│   └── utils.ts        # Utility functions (cn for className merging)
├── pages/              # Route components
│   ├── Landing.tsx     # Public landing page
│   ├── Auth.tsx        # Authentication page (sign in/up)
│   ├── Dashboard.tsx   # Main dashboard (protected route)
│   └── NotFound.tsx    # 404 page
├── App.tsx             # Root component with routing and providers
└── main.tsx            # Entry point

supabase/
├── config.toml         # Supabase project configuration
├── functions/
│   └── analyze-food/   # Edge function for AI food analysis
└── migrations/         # Database migrations
```

### Database Schema

**Tables:**
- `profiles` - User profile data (display_name, avatar_url)
- `meals` - Meal logging (food_name, calories, protein, carbs, fats, meal_type, image_url)
- `user_goals` - Daily nutrition targets (daily_calories, target_protein, target_carbs, target_fats)

**Storage Buckets:**
- `meal-photos` - Public bucket for meal images

**Row Level Security (RLS):** All tables have RLS enabled. Users can only access their own data via `auth.uid()` policies.

**Triggers:**
- Auto-creates profile and goals when a new user signs up (`handle_new_user()` function)
- Auto-updates `updated_at` timestamps on profile and goal changes

### Authentication Flow

The app uses Supabase Auth with the `useAuth` hook (`src/hooks/useAuth.ts`):
- Email/password authentication
- Google OAuth (redirects to `/dashboard` after sign-in)
- Protected routes check authentication in `useEffect` and redirect to `/auth` if not logged in
- Auth state is managed via `onAuthStateChange` listener

### Routing

Routes are defined in `App.tsx`:
- `/` - Landing page (public)
- `/auth` - Authentication page (public)
- `/dashboard` - Main dashboard (protected, redirects to /auth if not authenticated)
- `*` - 404 Not Found page

**Important:** New routes must be added ABOVE the `*` catch-all route in `App.tsx:24`.

### UI Components

This project uses shadcn-ui components from `src/components/ui/`. These are auto-generated via the shadcn CLI and should NOT be manually edited. To add new components:

```bash
npx shadcn@latest add <component-name>
```

Components use the `@` alias which resolves to `src/` (configured in `vite.config.ts` and `tsconfig.json`).

### Styling

- Tailwind CSS for utility classes
- Custom gradient utilities defined in `tailwind.config.ts`
- Theme support via `next-themes` package
- Global styles in `src/index.css`

### State Management

- **React Query (TanStack Query):** Used for server state management (data fetching, caching, mutations)
- **Local State:** Component state via `useState` and `useEffect`
- **Auth State:** Managed by `useAuth` hook, synchronized with Supabase auth changes

## Important Patterns

### Making Database Queries

Always use the Supabase client from `@/integrations/supabase/client`:

```typescript
import { supabase } from "@/integrations/supabase/client";

// Query example
const { data, error } = await supabase
  .from('meals')
  .select('*')
  .eq('user_id', user.id);
```

### Protected Routes

Pages that require authentication should include this pattern:

```typescript
const { user, loading } = useAuth();
const navigate = useNavigate();

useEffect(() => {
  if (!loading && !user) {
    navigate("/auth");
  }
}, [user, loading, navigate]);

if (loading) return <LoadingState />;
if (!user) return null;
```

### Environment Variables

Required environment variables (stored in `.env`):
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Supabase anon/public key

Note: `.env` is gitignored. Never commit secrets to the repository.

### Edge Functions

The `analyze-food` edge function is configured in `supabase/config.toml` with `verify_jwt = false`. If adding new edge functions that require authentication, set `verify_jwt = true` and handle JWT verification in the function.

## Common Workflows

### Adding a New Page

1. Create component in `src/pages/<PageName>.tsx`
2. Add route in `App.tsx` BEFORE the `*` catch-all route
3. If protected, add authentication check using `useAuth` hook

### Adding a New Database Table

1. Create migration: `npx supabase migration new add_<table_name>`
2. Write SQL in the generated migration file
3. Enable RLS: `ALTER TABLE <table_name> ENABLE ROW LEVEL SECURITY;`
4. Add RLS policies for select/insert/update/delete operations
5. Apply migration: `npx supabase db push`
6. Regenerate types: `npx supabase gen types typescript --local > src/integrations/supabase/types.ts`

### Working with Supabase Storage

Upload files to the `meal-photos` bucket:

```typescript
const { data, error } = await supabase.storage
  .from('meal-photos')
  .upload(`${user.id}/${filename}`, file);
```

Retrieve public URL:

```typescript
const { data } = supabase.storage
  .from('meal-photos')
  .getPublicUrl(`${user.id}/${filename}`);
```

## Project Metadata

This project was created using Lovable (lovable.dev), a platform for AI-assisted web development. Changes can be made either:
- Via the Lovable web interface
- By editing locally and pushing to the repository

Both approaches sync automatically with the Lovable platform.
