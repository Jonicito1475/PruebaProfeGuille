import { CarItem } from "../@types/CarItems.types"

export async function fetchCarGallery(): Promise<CarItem[]> {
  // const response = await fetch(`https://dev.matiivilla.cl/videos_cronapp/cars`)
  // if (!response.ok) {
  //   throw new Error(`Error Http ${response.status}`)
  // }

  // const json = await response.json()
  const json = {
    success: true,
    msg: "Operación exitosa",
    data: [
      {
        id: 6,
        marca: "honda",
        modelo: "civic",
        precio: "100",
        imagen: "https://dev.matiivilla.cl/videos_cronapp/honda.jpeg",
      },
      {
        id: 7,
        marca: "Suzuki",
        modelo: "Jimny",
        precio: "200",
        imagen: "https://dev.matiivilla.cl/videos_cronapp/jimny.jpeg",
      },
      {
        id: 13,
        marca: "Chevrolet",
        modelo: "corsa",
        precio: "300",
        imagen: "https://dev.matiivilla.cl/videos_cronapp/corsa.jpg",
      },
      {
        id: 14,
        marca: "mitsubishi",
        modelo: "outlander",
        precio: "400",
        imagen: "https://dev.matiivilla.cl/videos_cronapp/outlander.jpeg",
      },
      {
        id: 15,
        marca: "Ford",
        modelo: "Fiesta",
        precio: "500",
        imagen: "https://dev.matiivilla.cl/videos_cronapp/ford.jpg",
      },
    ],
  }
  if (!json.success || !Array.isArray(json.data)) {
    throw new Error("La respuesta ta maluca")
  }

  return json.data.map((item: any) => ({
    id: item.id,
    marca: item.marca,
    modelo: item.modelo,
    precio: item.precio,
    imagen: item.imagen,
  }))
}
