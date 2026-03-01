import { PrismaClient } from '@prisma/client';

export { PrismaClient } from '@prisma/client';
export { Decimal } from '@prisma/client/runtime/library';

export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});
