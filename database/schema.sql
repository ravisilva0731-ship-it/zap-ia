-- ZAP IA: multi-tenant restaurant operations schema
create extension if not exists pgcrypto;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business_type text not null default 'restaurant',
  owner_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner','manager','staff')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create table if not exists public.business_settings (
  organization_id uuid primary key references public.organizations(id) on delete cascade,
  phone text,
  opening_hours text,
  delivery_fee numeric(10,2) not null default 0 check (delivery_fee >= 0),
  accepts_pickup boolean not null default true,
  accepts_delivery boolean not null default true,
  payment_methods text[] not null default array['Pix','Dinheiro','Cartão na entrega'],
  address text,
  ai_instructions text not null default 'Seja cordial. Consulte o cardápio cadastrado e confirme todos os detalhes antes de registrar o pedido.',
  updated_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  description text not null default '',
  category text not null default 'Outros',
  price numeric(10,2) not null check (price >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists menu_items_org_idx on public.menu_items(organization_id, active, category);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  phone text,
  address text,
  notes text,
  created_at timestamptz not null default now(),
  unique (organization_id, phone)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity unique,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  customer_phone text,
  delivery_address text,
  fulfillment_type text not null default 'delivery' check (fulfillment_type in ('delivery','pickup')),
  status text not null default 'new' check (status in ('new','confirmed','preparing','out_for_delivery','completed','cancelled')),
  subtotal numeric(10,2) not null default 0 check (subtotal >= 0),
  delivery_fee numeric(10,2) not null default 0 check (delivery_fee >= 0),
  total numeric(10,2) not null default 0 check (total >= 0),
  payment_method text,
  notes text,
  source text not null default 'dashboard' check (source in ('dashboard','whatsapp','instagram','phone')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists orders_org_created_idx on public.orders(organization_id, created_at desc);
create index if not exists orders_org_status_idx on public.orders(organization_id, status);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  menu_item_id uuid references public.menu_items(id) on delete set null,
  name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price >= 0),
  line_total numeric(10,2) generated always as (quantity * unit_price) stored
);

create table if not exists public.delivery_zones (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  fee numeric(10,2) not null default 0 check (fee >= 0),
  active boolean not null default true,
  unique (organization_id, name)
);

create table if not exists public.agent_settings (
  organization_id uuid primary key references public.organizations(id) on delete cascade,
  enabled boolean not null default false,
  agent_name text not null default 'Assistente ZAP',
  tone text not null default 'cordial e objetivo',
  system_instructions text not null default '',
  handoff_message text not null default 'Vou chamar uma pessoa da equipe para continuar seu atendimento.',
  updated_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  channel text not null default 'whatsapp' check (channel in ('whatsapp','instagram','manual')),
  external_contact_id text,
  status text not null default 'open' check (status in ('open','waiting','resolved','human')),
  assigned_to uuid references auth.users(id) on delete set null,
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_type text not null check (sender_type in ('customer','agent','staff','system')),
  content text not null,
  external_message_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.knowledge_items (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  title text not null,
  content text not null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS: every tenant-owned record is scoped to a membership.
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.business_settings enable row level security;
alter table public.menu_items enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.delivery_zones enable row level security;
alter table public.agent_settings enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.knowledge_items enable row level security;

drop policy if exists "owners create organizations" on public.organizations;
create policy "owners create organizations" on public.organizations for insert to authenticated with check (owner_id = (select auth.uid()));
drop policy if exists "members read organizations" on public.organizations;
create policy "members read organizations" on public.organizations for select to authenticated using (owner_id = (select auth.uid()) or exists (select 1 from public.organization_members m where m.organization_id = id and m.user_id = (select auth.uid())));
drop policy if exists "owners update organizations" on public.organizations;
create policy "owners update organizations" on public.organizations for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

drop policy if exists "members read memberships" on public.organization_members;
create policy "members read memberships" on public.organization_members for select to authenticated using (user_id = (select auth.uid()) or exists (select 1 from public.organization_members mine where mine.organization_id = organization_id and mine.user_id = (select auth.uid()) and mine.role in ('owner','manager')));
drop policy if exists "owners add memberships" on public.organization_members;
create policy "owners add memberships" on public.organization_members for insert to authenticated with check (user_id = (select auth.uid()) and exists (select 1 from public.organizations o where o.id = organization_id and o.owner_id = (select auth.uid())));

-- Shared tenant policy template, expressed explicitly for predictable RLS.
drop policy if exists "members manage business settings" on public.business_settings;
create policy "members manage business settings" on public.business_settings for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = business_settings.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = business_settings.organization_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage menu items" on public.menu_items;
create policy "members manage menu items" on public.menu_items for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = menu_items.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = menu_items.organization_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage customers" on public.customers;
create policy "members manage customers" on public.customers for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = customers.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = customers.organization_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage orders" on public.orders;
create policy "members manage orders" on public.orders for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = orders.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = orders.organization_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage order items" on public.order_items;
create policy "members manage order items" on public.order_items for all to authenticated using (exists (select 1 from public.orders o join public.organization_members m on m.organization_id = o.organization_id where o.id = order_items.order_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.orders o join public.organization_members m on m.organization_id = o.organization_id where o.id = order_items.order_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage delivery zones" on public.delivery_zones;
create policy "members manage delivery zones" on public.delivery_zones for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = delivery_zones.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = delivery_zones.organization_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage agent settings" on public.agent_settings;
create policy "members manage agent settings" on public.agent_settings for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = agent_settings.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = agent_settings.organization_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage conversations" on public.conversations;
create policy "members manage conversations" on public.conversations for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = conversations.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = conversations.organization_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage messages" on public.messages;
create policy "members manage messages" on public.messages for all to authenticated using (exists (select 1 from public.conversations c join public.organization_members m on m.organization_id = c.organization_id where c.id = messages.conversation_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.conversations c join public.organization_members m on m.organization_id = c.organization_id where c.id = messages.conversation_id and m.user_id = (select auth.uid())));
drop policy if exists "members manage knowledge items" on public.knowledge_items;
create policy "members manage knowledge items" on public.knowledge_items for all to authenticated using (exists (select 1 from public.organization_members m where m.organization_id = knowledge_items.organization_id and m.user_id = (select auth.uid()))) with check (exists (select 1 from public.organization_members m where m.organization_id = knowledge_items.organization_id and m.user_id = (select auth.uid())));

grant select, insert, update on public.organizations to authenticated;
grant select, insert on public.organization_members to authenticated;
grant select, insert, update, delete on public.business_settings, public.menu_items, public.customers, public.orders, public.order_items, public.delivery_zones, public.agent_settings, public.conversations, public.messages, public.knowledge_items to authenticated;
