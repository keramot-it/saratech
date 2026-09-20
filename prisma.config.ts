// Prisma 7 configuration — connection URLs live here (not in schema.prisma).
// See https://pris.ly/d/prisma7-client-config

import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
