import { writeFile } from "fs/promises"
import { join } from "path"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const formData = await req.formData()
  const file = formData.get("file") as File

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const filename = `${Date.now()}-${file.name}`
  const path = join(process.cwd(), "public/images/products", filename)

  await writeFile(path, buffer)

  return NextResponse.json({ url: `/images/products/${filename}` })
}