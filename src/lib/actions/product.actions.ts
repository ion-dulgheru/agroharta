"use server"

import { prisma } from "@/lib/db"

export async function getAllProducts() {
  const products = await prisma.product.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  })
  return products
}
