import bcrypt from 'bcryptjs';
import { connectDb, closeDb } from '../db.js';
import {
  seedSettings,
  seedServices,
  seedPortfolio,
  seedTestimonials,
  seedTeam,
  seedAdminUser
} from './seedData.js';

async function seed() {
  const db = await connectDb();

  console.log('Seeding settings...');
  await db.collection('settings').updateOne(
    { _id: 'settings' },
    { $set: seedSettings },
    { upsert: true }
  );

  console.log('Seeding services...');
  await db.collection('services').deleteMany({});
  await db.collection('services').insertMany(seedServices);

  console.log('Seeding portfolio items...');
  await db.collection('portfolioItems').deleteMany({});
  await db.collection('portfolioItems').insertMany(seedPortfolio);

  console.log('Seeding testimonials...');
  await db.collection('testimonials').deleteMany({});
  await db.collection('testimonials').insertMany(seedTestimonials);

  console.log('Seeding team members...');
  await db.collection('teamMembers').deleteMany({});
  await db.collection('teamMembers').insertMany(seedTeam);

  console.log('Seeding admin user...');
  const passwordHash = await bcrypt.hash(seedAdminUser.plainPassword, 10);
  const { plainPassword, ...userWithoutPlainPassword } = seedAdminUser;
  await db.collection('users').updateOne(
    { _id: seedAdminUser._id },
    { $set: { ...userWithoutPlainPassword, passwordHash } },
    { upsert: true }
  );

  console.log('\nDone. Demo admin login:');
  console.log(`  email:    ${seedAdminUser.email}`);
  console.log(`  password: ${seedAdminUser.plainPassword}`);

  await closeDb();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
