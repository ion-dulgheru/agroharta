import type { Prisma } from "@/generated/prisma/client"

export type Product = Prisma.ProductGetPayload<{
  include: { user: true }
}>