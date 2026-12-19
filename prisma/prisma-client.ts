import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/client";

const globalClient = globalThis as typeof globalThis & { luminPrisma?: PrismaClient };
let client: PrismaClient | undefined;

export function getPrisma() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is required");
  client ??= globalClient.luminPrisma ?? new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  if (process.env.NODE_ENV !== "production") globalClient.luminPrisma = client;
  return client;
}
