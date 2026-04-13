import { PrismaClient } from '@prisma/client'

// Create a new PrismaClient instance
// In development, we need to avoid the global cache issue with hot reload
function createPrismaClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })
}

// For development, always use a fresh client to avoid issues with schema changes
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Force new client if user model doesn't exist (schema change detection)
const needsNewClient = !globalForPrisma.prisma || !('user' in globalForPrisma.prisma)

export const db = needsNewClient ? createPrismaClient() : globalForPrisma.prisma!

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db
}

// Re-export Prisma types
export { Prisma } from '@prisma/client'
