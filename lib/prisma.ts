import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { Pool } from "@neondatabase/serverless";
import { cache } from "react";

export const getPrisma = cache(() => {
  // Neon's serverless driver only talks to Neon; any other Postgres (local
  // dev, CI) uses Prisma's normal TCP engine.
  if (!process.env.DATABASE_URL?.includes("neon.tech")) return new PrismaClient();
  const neon = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaNeon(neon);
  return new PrismaClient({ adapter });
});
