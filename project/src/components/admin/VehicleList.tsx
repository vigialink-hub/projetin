import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Eye } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { Vehicle } from '../../types'
import LoadingSpinner from '../common/LoadingSpinner'
import ImageCarousel from '../common/ImageCarousel'

interface VehicleListProps {
  refresh: number
}

const VehicleList: React.FC<VehicleListProps> = ({ refresh }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchVehicles()
  }, [refresh])

  const fetchVehicles = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setVehicles(data || [])
    } catch (error) {
      console.error('Erro ao carregar veículos:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteVehicle = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este veículo?')) return

    try {
      const { error } = await supabase
        .from('vehicles')
        .delete()
        .eq('id', id)

      if (error) throw error
      fetchVehicles()
    } catch (error) {
      console.error('Erro ao excluir veículo:', error)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Veículos Cadastrados</h2>

      {vehicles.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          Nenhum veículo cadastrado ainda.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <ImageCarousel
                images={vehicle.images}
                alt={`${vehicle.brand} ${vehicle.model}`}
                className="h-48 w-full"
              />
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">
                      {vehicle.brand} {vehicle.model}
                    </h3>
                    <p className="text-gray-600">{vehicle.year}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                    {vehicle.category === 'cars' ? 'Carro' : 'Moto'}
                  </span>
                </div>

                <p className="text-2xl font-bold text-green-600 mb-3">
                  R$ {vehicle.price.toLocaleString('pt-BR')}
                </p>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {vehicle.description}
                </p>

                <div className="flex space-x-2">
                  <button
                    onClick={() => window.open(`/?vehicle=${vehicle.id}`, '_blank')}
                    className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 flex items-center justify-center space-x-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Ver</span>
                  </button>
                  <button
                    onClick={() => deleteVehicle(vehicle.id)}
                    className="flex-1 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 flex items-center justify-center space-x-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Excluir</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default VehicleList