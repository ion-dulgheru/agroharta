import { prisma } from "@/lib/db"

async function main() {
  // Creează un user de test
  const user = await prisma.user.upsert({
    where: { telefon: "060581901" },
    update: {},
    create: {
      name: "Test",
      surname: "User",
      email: "test@agroharta.md",
      password: "parola123",
    },
  })

  const productsData = [
    {
      name: "Rosii de gradina",
      category: "Legume",
      quantity: 200,
      price: 25,
      location: "Rusestii Noi",
      lat: 46.9327,
      lng: 28.6416,
      image: "/images/products/tomatoes.png",
      userId: user.id,
    },
    {
      name: "Miere de albine",
      category: "Apicultura",
      quantity: 50,
      price: 120,
      location: "Orhei",
      lat: 47.3817,
      lng: 28.8233,
      image: "/images/products/honey.png",
      userId: user.id,
    },
    {
      name: "Mere Ionatan",
      category: "Fructe",
      quantity: 500,
      price: 12,
      location: "Soroca",
      lat: 48.1667,
      lng: 28.2833,
      image: "/images/products/apples.png",
      userId: user.id,
    },
    {
      name: "Cartofi noi",
      category: "Legume",
      quantity: 1000,
      price: 8,
      location: "Cahul",
      lat: 45.9044,
      lng: 28.1942,
      image: "/images/products/potatoes.png",
      userId: user.id,
    },
    {
      name: "Nuci",
      category: "Fructe",
      quantity: 300,
      price: 80,
      location: "Ungheni",
      lat: 47.2103,
      lng: 27.8003,
      image: "/images/products/walnuts.png",
      userId: user.id,
    },
    {
      name: "Branza de casa",
      category: "Lactate",
      quantity: 30,
      price: 90,
      location: "Criuleni",
      lat: 47.2133,
      lng: 29.1600,
      image: "/images/products/cheese.png",
      userId: user.id,
    },
  ]

  for (const product of productsData) {
    await prisma.product.create({ data: product })
  }

  console.log("Seed complet!")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())