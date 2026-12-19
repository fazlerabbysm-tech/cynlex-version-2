import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  schemaReadyPromise: Promise<void> | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

export async function ensureDbTables(): Promise<void> {
  if (!globalForPrisma.schemaReadyPromise) {
    globalForPrisma.schemaReadyPromise = (async () => {
      try {
        await db.$executeRawUnsafe(`
          CREATE TABLE IF NOT EXISTS \`Submission\` (
            \`id\` VARCHAR(191) NOT NULL,
            \`type\` VARCHAR(191) NOT NULL,
            \`source\` VARCHAR(191) NOT NULL,
            \`name\` VARCHAR(191) NOT NULL,
            \`email\` VARCHAR(191) NOT NULL,
            \`phone\` VARCHAR(191) NOT NULL DEFAULT '',
            \`subject\` VARCHAR(191) NOT NULL DEFAULT '',
            \`details\` LONGTEXT NOT NULL,
            \`meta\` LONGTEXT NOT NULL,
            \`status\` VARCHAR(191) NOT NULL DEFAULT 'new',
            \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
            \`updatedAt\` DATETIME(3) NOT NULL,
            PRIMARY KEY (\`id\`)
          ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
        `);
        await db.$executeRawUnsafe(`
          CREATE TABLE IF NOT EXISTS \`BlogPost\` (
            \`id\` VARCHAR(191) NOT NULL,
            \`slug\` VARCHAR(191) NOT NULL,
            \`title\` VARCHAR(191) NOT NULL,
            \`excerpt\` TEXT NOT NULL,
            \`category\` VARCHAR(191) NOT NULL,
            \`tags\` TEXT NOT NULL,
            \`publishedAt\` VARCHAR(191) NOT NULL,
            \`readTime\` VARCHAR(191) NOT NULL DEFAULT '5 min read',
            \`coverImage\` LONGTEXT NOT NULL,
            \`authorName\` VARCHAR(191) NOT NULL DEFAULT 'Cynlex Digital',
            \`authorInitials\` VARCHAR(191) NOT NULL DEFAULT 'CD',
            \`keyTakeaways\` LONGTEXT NOT NULL,
            \`sections\` LONGTEXT NOT NULL,
            \`quoteText\` TEXT NOT NULL,
            \`quoteAttribution\` VARCHAR(191) NOT NULL DEFAULT '',
            \`metaTitle\` VARCHAR(191) NOT NULL DEFAULT '',
            \`metaDescription\` TEXT NOT NULL,
            \`published\` BOOLEAN NOT NULL DEFAULT true,
            \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
            \`updatedAt\` DATETIME(3) NOT NULL,
            UNIQUE INDEX \`BlogPost_slug_key\`(\`slug\`),
            PRIMARY KEY (\`id\`)
          ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
        `);
      } catch (err) {
        globalForPrisma.schemaReadyPromise = undefined;
        throw err;
      }
    })();
  }
  return globalForPrisma.schemaReadyPromise;
}

export async function checkDbHealth(): Promise<{
  ok: boolean;
  count?: number;
  error?: string;
}> {
  try {
    await ensureDbTables();
    const count = await db.submission.count();
    return { ok: true, count };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: message };
  }
}