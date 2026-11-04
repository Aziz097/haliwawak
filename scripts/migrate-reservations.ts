import 'dotenv/config';
import { db } from '../src/db';
import { sql } from 'drizzle-orm';

async function migrate() {
  console.log('Creating reservations table if not exists...');
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS reservations (
      id SERIAL PRIMARY KEY,
      group_name TEXT NOT NULL,
      institution TEXT,
      leader_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      visit_date TEXT NOT NULL,
      visit_time TEXT NOT NULL DEFAULT '09:00',
      visitor_count INTEGER NOT NULL,
      purpose TEXT NOT NULL DEFAULT 'Edukasi',
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS reservations_visit_date_idx ON reservations (visit_date);
  `);
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS reservations_status_idx ON reservations (status);
  `);
  console.log('Reservations table and indices created successfully.');
  process.exit(0);
}

migrate().catch((err) => {
  console.error('Failed to migrate reservations table:', err);
  process.exit(1);
});
