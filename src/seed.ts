import bcrypt from 'bcrypt';
import { prisma } from './prisma';

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  const hashed = await bcrypt.hash(adminPassword, 10);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: 'Admin', password: hashed, role: 'admin' },
    create: { name: 'Admin', email: adminEmail, password: hashed, role: 'admin' },
  });
  console.log('Seed: ensured admin user exists:', adminEmail);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
