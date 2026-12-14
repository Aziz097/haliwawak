import 'dotenv/config';
import { db } from '../src/db';
import { sql } from 'drizzle-orm';

async function migrate() {
  console.log('Creating page_views table and analytics indices if not exists...');
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS page_views (
      id SERIAL PRIMARY KEY,
      path TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_slug TEXT,
      referrer_domain TEXT NOT NULL,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT,
      country TEXT,
      region TEXT,
      city TEXT,
      device_type TEXT NOT NULL,
      visitor_hash TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS page_views_created_idx ON page_views (created_at);
  `);
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS page_views_path_created_idx ON page_views (path, created_at);
  `);
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS page_views_entity_idx ON page_views (entity_type, entity_slug, created_at);
  `);
  await db.execute(sql`
    INSERT INTO settings (key, value, "group")
    VALUES ('reservation_notify_email', 'pugunghaliwawak@gmail.com', 'umum')
    ON CONFLICT (key) DO NOTHING;
  `);
  console.log('Analytics table, indices, and default notify email verified.');
  process.exit(0);
}

migrate().catch((err) => {
  console.error('Failed to migrate analytics schema:', err);
  process.exit(1);
});
