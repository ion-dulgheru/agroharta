import {prisma} from "@/lib/db"
import {auth} from "@/auth"
import {NextResponse} from "next/server"
export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  }

  try {
    const products = await prisma.product.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (err) {
    console.error("Prisma error:", err);
    return NextResponse.json({ error: "Eroare server" }, { status: 500 });
  }
}

export async function POST(req:Request){
  const session =await auth();
  console.log("Session user ID:", session?.user?.id);
  if (!session?.user?.id){
    return NextResponse.json({error:"Neautorizat"},{status: 401})
  }
  const body=await req.json();
    const { name, description, price, quantity, location, category,subcategory, image, lat, lng } = body;
    if (!name || !price || !quantity || !location || !category || !image || !lat || !lng) {
  return NextResponse.json({ error: "Câmpuri lipsă" }, { status: 400 });
}
   try {
  // Verify the user exists in the DB
  const userExists = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true },
  })
  console.log("Session user ID:", session.user.id)
  console.log("User exists in DB:", !!userExists)

  if (!userExists) {
    return NextResponse.json(
      { error: "Utilizatorul nu există în baza de date" },
      { status: 400 }
    )
  }

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      location,
      category,
      subcategory,
      image,
      lat: parseFloat(lat),
lng: parseFloat(lng),
      userId: session.user.id,
    },
  })
  return NextResponse.json(product, { status: 201 })
} catch (err) {
  console.error("Prisma error:", err)
  return NextResponse.json({ error: "Eroare server" }, { status: 500 })
}
}
