-- Amber's Alchemy Automation Engine — marketing tables
-- Run once against Neon (DATABASE_URL)

CREATE TABLE IF NOT EXISTS subscribers (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  source TEXT DEFAULT 'site',            -- site | quiz | checkout | qr
  status TEXT DEFAULT 'active',          -- active | unsubscribed
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS social_queue (
  id SERIAL PRIMARY KEY,
  platform TEXT NOT NULL,                -- instagram | pinterest | tiktok | facebook
  caption TEXT NOT NULL,
  hashtags TEXT,
  image_idea TEXT,
  status TEXT DEFAULT 'draft',           -- draft | sent_to_admin | posted
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS email_log (
  id SERIAL PRIMARY KEY,
  kind TEXT NOT NULL,                    -- campaign | payment_nudge | welcome
  recipient TEXT NOT NULL,
  subject TEXT,
  order_ref TEXT,
  sent_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_events (
  id SERIAL PRIMARY KEY,
  event TEXT NOT NULL,                   -- pageview | add_to_cart | quiz_complete | checkout_start
  path TEXT,
  ref TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Payment follow-up needs a nudge counter on orders
ALTER TABLE orders ADD COLUMN IF NOT EXISTS nudge_count INT DEFAULT 0;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS last_nudge_at TIMESTAMPTZ;
