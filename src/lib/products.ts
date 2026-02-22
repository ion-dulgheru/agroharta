export interface Product {
  id: number
  name: string
  category: string
  quantity: string
  price: string
  location: string
  lat: number
  lng: number
  seller: string
  image: string
}

export const products: Product[] = [
  {
    id: 1,
    name: "Rosii de gradina",
    category: "Legume",
    quantity: "200 kg",
    price: "25 lei/kg",
    location: "Rusestii Noi",
    lat: 46.9327,
    lng: 28.6416,
    seller: "Dulgheru Lilia",
    image: "/images/products/tomatoes.png",
  },
  
  {
    id: 2,
    name: "Miere de albine",
    category: "Apicultura",
    quantity: "50 kg",
    price: "120 lei/kg",
    location: "Orhei",
    lat: 47.3817,
    lng: 28.8233,
    seller: "Maria Rusu",
    image: "/images/products/honey.png",
  },
  {
    id: 3,
    name: "Mere Ionatan",
    category: "Fructe",
    quantity: "500 kg",
    price: "12 lei/kg",
    location: "Soroca",
    lat: 48.1667,
    lng: 28.2833,
    seller: "Vasile Cojocaru",
    image: "/images/products/apples.png",
  },
  {
    id: 4,
    name: "Cartofi noi",
    category: "Legume",
    quantity: "1000 kg",
    price: "8 lei/kg",
    location: "Cahul",
    lat: 45.9044,
    lng: 28.1942,
    seller: "Andrei Moraru",
    image: "/images/products/potatoes.png",
  },
  {
    id: 5,
    name: "Nuci",
    category: "Fructe",
    quantity: "300 kg",
    price: "80 lei/kg",
    location: "Ungheni",
    lat: 47.2103,
    lng: 27.8003,
    seller: "Elena Lungu",
    image: "/images/products/walnuts.png",
  },
  {
    id: 6,
    name: "Branza de casa",
    category: "Lactate",
    quantity: "30 kg",
    price: "90 lei/kg",
    location: "Criuleni",
    lat: 47.2133,
    lng: 29.1600,
    seller: "Nicolae Ceban",
    image: "/images/products/cheese.png",
  },
]
