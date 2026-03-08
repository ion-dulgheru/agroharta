// app/api/geocode/route.ts
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")

  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
    {
      headers: {
        "User-Agent": "AgroHarta/1.0 (contact@agroharta.md)",
      },
    }
  )
  const data = await res.json()
  return Response.json(data)
}