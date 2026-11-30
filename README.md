# TypeQuest

TypeQuest is a typing role-playing game (RPG) built with Next.js, React, and Phaser. Players create a hero, type to attack enemies, make story choices, collect equipment, earn experience, and save progress to Supabase.

## Run locally

Requirements: Node.js 20 or newer and a Supabase project for authentication and cloud saves.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Useful checks:

```bash
npm run lint
npm run build
```

Lint currently passes with two non-blocking React Hook dependency warnings in `game/components/BattleInterface.tsx` and `game/components/TypingEngine.tsx`.

## Supabase setup

Create `.env.local` from `.env.example` and provide:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SECRET_KEY=your-server-only-secret
```

Run `supabase/schema.sql` in the Supabase SQL editor. The schema creates profiles, roles, and save-slot storage. Turn off **Confirm email** in Supabase Auth while developing if you want new accounts to sign in immediately.

To grant administrator access, create a user through `/register`, copy the user's Auth ID from Supabase, and run:

```sql
insert into public.user_roles (user_id, role)
values ('USER_AUTH_ID', 'admin')
on conflict (user_id) do update set role = 'admin';
```

Administrators can use `/admin` to review player accounts and activate or deactivate non-admin users.

## Gameplay

1. Visit `/register` and create a player account.
2. Create a character from the main menu and choose Warrior, Mage, or Archer.
3. Open `/game` and select a save slot.
4. Read the opening story and choose whether to protect Eldoria or investigate the forest.
5. Complete the Goblin Warrior encounter by typing each passage accurately.
6. Collect the battle reward and continue into the new post-battle branch:
   - **Seek the Forgotten Shrine** to follow the crystal shard into the forest.
   - **Rally the Village** to prepare Eldoria for the next attack.
7. Reach **The Road Ahead** to complete Chapter One.
8. Continue into Chapter Two, **The Blooming Dark**, and choose whether to protect the road or study the strange bloom.
9. Defeat the **Mosscap Stalker** using the new mushroom enemy animations and collect the second crystal fragment.

Combat rewards experience, updates character stats, and adds branch-specific equipment to the inventory. Each typing challenge now uses the passage selected by the current chapter, enemy, and story choice; the text is no longer replaced by a class-only passage. Story, combat, inventory, and decisions are saved per account and save slot.

The `/game` sidebar records every visited story checkpoint. Completed chapters remain replayable: select any unlocked checkpoint to revisit that part of the story, including a previous encounter. Selecting a completed fight starts a fresh battle while preserving the character, inventory, and story decisions.

## Project map

- `app/` — Next.js routes for the landing page, authentication, game, admin, and test screens.
- `game/components/` — typing and combat user interfaces.
- `game/engine/` — combat, character, class, inventory, rewards, saves, and story rules.
- `game/data/` — chapter and battle content.
- `game/scenes/` — Phaser battle scene integration.
- `public/assets/backgrounds/` — battle backgrounds, including the Chapter Two daytime forest path.
- `public/assets/enemies/mushroom/` — mushroom enemy texture atlases and animation metadata.

Chapter Two's Phaser arena adds a slow background drift, warm animated sunbeams, floating luminous spores, and a pulsing ambient glow. Chapter One keeps its original nighttime atmosphere.
- `lib/supabase/` — browser, server-admin, and database helpers.
- `supabase/schema.sql` — database tables, policies, and role setup.

## Development notes

The browser-only game UI uses Client Components where it needs state, keyboard input, local storage, or Phaser. Server-side Supabase helpers keep secret-key access off the client. Do not expose `SUPABASE_SECRET_KEY` with a `NEXT_PUBLIC_` prefix or commit `.env.local`.

The Phaser scene is dynamically imported with server-side rendering disabled. This prevents browser-only Phaser APIs from running during a Next.js server render.
