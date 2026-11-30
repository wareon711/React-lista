import { useState } from 'react'
import './App.css'
import Carro from './Carro.jsx'

const listaCarros = [
  {
    id: 1,
    nombre: 'Koenigsegg Jesko',
    tipo: 'Superdeportivo',
    info: 'Es un auto sueco muy rápido y potente.',
    foto: 'https://images.unsplash.com/photo-1709221387942-ddd6603c7d97?w=600&q=80',
  },
  {
    id: 2,
    nombre: 'Bugatti Chiron',
    tipo: 'Superdeportivo',
    info: 'Uno de los carros más caros y veloces del mundo.',
    foto: 'https://images.unsplash.com/photo-1627454820516-dc767bcb4d3e?w=600&q=80',
  },
  {
    id: 3,
    nombre: 'Ferrari 458',
    tipo: 'Superdeportivo',
    info: 'Carro rojo clásico de Italia con motor V8.',
    foto: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80',
  },
  {
    id: 4,
    nombre: 'Lamborghini Aventador',
    tipo: 'Superdeportivo',
    info: 'Tiene puertas que abren hacia arriba y motor V12.',
    foto: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=600&q=80',
  },
  {
    id: 5,
    nombre: 'Porsche 911 GT3',
    tipo: 'Superdeportivo',
    info: 'Carro alemán diseñado para correr en pista.',
    foto: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=700&q=80',
  },
  {
    id: 6,
    nombre: 'McLaren 720S',
    tipo: 'Superdeportivo',
    info: 'Carro inglés muy ligero y aerodinámico.',
    foto: 'https://images.unsplash.com/photo-1621615578530-cbf3c443165f?w=700&q=80',
  },
  {
    id: 7,
    nombre: 'Ford GT',
    tipo: 'Superdeportivo',
    info: 'El auto deportivo más rápido de la marca Ford.',
    foto: 'https://images.unsplash.com/photo-1625231334168-35067f8853ed?w=700&q=80',
  },
  {
    id: 8,
    nombre: 'Aston Martin Vantage',
    tipo: 'Superdeportivo',
    info: 'Carro británico elegante estilo James Bond.',
    foto: 'https://images.unsplash.com/photo-1571753753463-636443ad284c?w=700&q=80',
  },
]

function App() {
  const [buscar, setBuscar] = useState('')

  const carrosFiltrados = listaCarros.filter((carro) =>
    carro.nombre.toLowerCase().includes(buscar.toLowerCase())
  )

  return (
    <div className="contenedor">
      <h1>Catálogo de Carros</h1>

      <input
        type="text"
        placeholder="Buscar carro..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
        className="buscador"
      />

      <div className="galeria">
        {carrosFiltrados.map((carro) => (
          <Carro
            key={carro.id}
            nombre={carro.nombre}
            tipo={carro.tipo}
            info={carro.info}
            foto={carro.foto}
          />
        ))}
      </div>
    </div>
  )
}

export default App
