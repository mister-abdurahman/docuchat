// src/lib/prisma.ts

import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });

// Create ONE instance and export it
export const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "warn", "error"]
      : ["warn", "error"],
});

// Every file in your application imports from here:
//   import { prisma } from '../lib/prisma';
//

// NEVER do this:
//   const prisma1 = new PrismaClient(); // in a service file
//   const prisma2 = new PrismaClient(); // in a repository file
//   // Two instances = two pools = wasted connections
