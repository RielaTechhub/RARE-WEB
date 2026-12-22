import "server-only";
import { Pool } from "pg";

const g = globalThis as unknown as { rarePool?: Pool };

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

function pool() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  g.rarePool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3, idleTimeoutMillis: 10_000 });
  return g.rarePool;
}

export async function q<T = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T[]> {
  return (await pool().query(sql, params)).rows as T[];
}

/** True for "table does not exist": the database is connected but /admin/setup has not been run. */
export const isNotSetUp = (e: unknown) => (e as { code?: string })?.code === "42P01";

export async function isReady() {
  if (!hasDatabase()) return false;
  try {
    await q("select 1 from users limit 1");
    return true;
  } catch (e) {
    if (isNotSetUp(e)) return false;
    throw e;
  }
}

/** Runs `fn` in one transaction. */
export async function tx(fn: (run: (sql: string, params?: unknown[]) => Promise<Record<string, unknown>[]>) => Promise<void>) {
  const c = await pool().connect();
  try {
    await c.query("begin");
    await fn(async (sql, params = []) => (await c.query(sql, params)).rows);
    await c.query("commit");
  } catch (e) {
    await c.query("rollback");
    throw e;
  } finally {
    c.release();
  }
}

export const schema = `
create table if not exists users (
  id bigint generated always as identity primary key,
  email text not null unique,
  name text not null,
  password_hash text not null,
  roles text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists sessions (
  token_hash text primary key,
  user_id bigint not null references users(id) on delete cascade,
  expires_at timestamptz not null
);
create index if not exists sessions_user on sessions(user_id);
create table if not exists texts (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
create table if not exists items (
  id bigint generated always as identity primary key,
  type text not null,
  slug text not null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  sort integer not null default 0,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (type, slug)
);
create table if not exists submissions (
  id bigint generated always as identity primary key,
  form text not null,
  data jsonb not null,
  status text not null default 'new',
  notes text not null default '',
  updated_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists submissions_form on submissions(form, created_at desc);
create table if not exists media (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mime text not null,
  bytes bytea not null,
  created_at timestamptz not null default now()
);
create table if not exists rate_limits (
  key text primary key,
  hits integer not null,
  expires_at timestamptz not null
);
`;
