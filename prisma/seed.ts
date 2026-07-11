import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@globalpayhub.com' },
    update: {},
    create: {
      email: 'admin@globalpayhub.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
      isVerified: true,
    },
  });

  // Create test user
  const userPassword = await bcrypt.hash('user123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'user@globalpayhub.com' },
    update: {},
    create: {
      email: 'user@globalpayhub.com',
      name: 'Test User',
      password: userPassword,
      role: 'USER',
      isVerified: true,
    },
  });

  // Create pricing plans
  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses',
      price: 0,
      currency: 'USD',
      interval: 'month',
      features: JSON.stringify(['100 transactions/month', 'Indian UPI payments', 'Basic dashboard', 'Email support']),
    },
    {
      name: 'Growth',
      description: 'For growing businesses',
      price: 29,
      currency: 'USD',
      interval: 'month',
      features: JSON.stringify(['10,000 transactions/month', 'Indian + International', 'Advanced analytics', 'Priority support', 'Instant settlement', 'API access']),
    },
    {
      name: 'Enterprise',
      description: 'For large-scale operations',
      price: 199,
      currency: 'USD',
      interval: 'month',
      features: JSON.stringify(['Unlimited transactions', 'All payment methods', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'White-label solution']),
    },
  ];

  for (const plan of plans) {
    await prisma.pricingPlan.upsert({
      where: { id: plan.name.toLowerCase() },
      update: plan,
      create: { id: plan.name.toLowerCase(), ...plan },
    });
  }

  console.log('Database seeded successfully!');
  console.log('Admin: admin@globalpayhub.com / admin123');
  console.log('User: user@globalpayhub.com / user123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
