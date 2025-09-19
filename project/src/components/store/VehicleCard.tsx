import React from 'react'
import { MessageCircle, Calendar, DollarSign } from 'lucide-react'
import { Vehicle } from '../../types'
import ImageCarousel from '../common/ImageCarousel'

interface VehicleCardProps {
  vehicle: Vehicle
  onViewDetails: (vehicle: Vehicle) => void
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onViewDetails }) => {
  const handleWhatsApp = () => {
    const message = `Olá! Tenho interesse no ${vehicle.brand} ${vehicle.model} ${vehicle.year} - R$ ${vehicle.price.toLocaleString('pt-BR')}`
    const whatsappUrl = `https://wa.me/${vehicle.whatsapp_number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div 
        className="cursor-pointer"
        onClick={() => onViewDetails(vehicle)}
      >
        <ImageCarousel
          images={vehicle.images}
          alt={`${vehicle.brand} ${vehicle.model}`}
          className="h-48 w-full"
        />
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">
              {vehicle.brand} {vehicle.model}
            </h3>
            <div className="flex items-center text-gray-600 text-sm">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{vehicle.year}</span>
            </div>
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
            {vehicle.category === 'cars' ? 'Carro' : 'Moto'}
          </span>
        </div>

        <div className="flex items-center mb-3">
          <DollarSign className="h-5 w-5 text-green-600 mr-1" />
          <span className="text-2xl font-bold text-green-600">
            R$ {vehicle.price.toLocaleString('pt-BR')}
          </span>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {vehicle.description}
        </p>

        <div className="flex space-x-2">
          <button
            onClick={() => onViewDetails(vehicle)}
            className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors font-medium"
          >
            Saber Mais
          </button>
          <button
            onClick={handleWhatsApp}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors flex items-center justify-center"
          >
            <MessageCircle className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default VehicleCard