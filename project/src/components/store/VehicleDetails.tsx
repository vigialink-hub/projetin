import React from 'react'
import { X, MessageCircle, Calendar, DollarSign, CheckCircle, CreditCard } from 'lucide-react'
import { Vehicle } from '../../types'
import ImageCarousel from '../common/ImageCarousel'

interface VehicleDetailsProps {
  vehicle: Vehicle
  onClose: () => void
}

const VehicleDetails: React.FC<VehicleDetailsProps> = ({ vehicle, onClose }) => {
  const handleWhatsApp = () => {
    const message = `Olá! Tenho interesse no ${vehicle.brand} ${vehicle.model} ${vehicle.year} - R$ ${vehicle.price.toLocaleString('pt-BR')}`
    const whatsappUrl = `https://wa.me/${vehicle.whatsapp_number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {vehicle.brand} {vehicle.model} {vehicle.year}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 p-2"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <ImageCarousel
                images={vehicle.images}
                alt={`${vehicle.brand} ${vehicle.model}`}
                className="h-64 w-full rounded-lg"
                enableFullscreen={true}
                enableFullscreen={true}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span className="text-lg">{vehicle.year}</span>
                </div>
                <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {vehicle.category === 'cars' ? 'Carro' : 'Moto'}
                </span>
              </div>

              <div className="flex items-center mb-6">
                <DollarSign className="h-6 w-6 text-green-600 mr-2" />
                <span className="text-3xl font-bold text-green-600">
                  R$ {vehicle.price.toLocaleString('pt-BR')}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Descrição</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {vehicle.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Formas de Pagamento</h3>
                  <div className="space-y-2">
                    {vehicle.payment_methods.map((method, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        <span className="text-gray-600">{method}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <CheckCircle className={`h-4 w-4 mr-2 ${vehicle.financing_available ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className={vehicle.financing_available ? 'text-gray-700' : 'text-gray-400'}>
                      Financiamento
                    </span>
                  </div>

                  <div className="flex items-center">
                    <CreditCard className={`h-4 w-4 mr-2 ${vehicle.accepts_credit_card ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className={vehicle.accepts_credit_card ? 'text-gray-700' : 'text-gray-400'}>
                      Cartão de Crédito
                      {vehicle.accepts_credit_card && vehicle.credit_card_installments && (
                        <span className="text-sm text-gray-500 ml-1">
                          (até {vehicle.credit_card_installments}x)
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleWhatsApp}
              className="w-full bg-green-500 text-white py-4 px-6 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-3 font-semibold text-lg"
            >
              <MessageCircle className="h-6 w-6" />
              <span>Entrar em Contato via WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VehicleDetails