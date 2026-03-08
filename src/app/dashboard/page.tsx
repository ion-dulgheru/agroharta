import { DashboardShell } from "@/components/dashboard-shell"
import { getAllProducts } from "@/lib/actions/product.actions"

export default async function DashboardPage() {
  const products = await getAllProducts()
  return <DashboardShell products={products} />
}
