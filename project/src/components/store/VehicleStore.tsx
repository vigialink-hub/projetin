import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Vehicle, CompanyInfo, VehicleCategory } from '../../types'
import Header from '../common/Header'
import CategoryFilter from './CategoryFilter'
import VehicleCard from './VehicleCard'
import VehicleDetails from './VehicleDetails'
import LoadingSpinner from '../common/LoadingSpinner'

const VehicleStore: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | 'all'>('all')
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      // Buscar informações da empresa
      const { data: companyData } = await supabase
        .from('company_info')
        .select('*')
        .single()

      if (companyData) {
        setCompanyInfo(companyData)
      }

      // Buscar veículos
      const { data: vehiclesData, error } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setVehicles(vehiclesData || [])
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredVehicles = selectedCategory === 'all' 
    ? vehicles 
    : vehicles.filter(vehicle => vehicle.category === selectedCategory)

  const carCount = vehicles.filter(v => v.category === 'cars').length
  const motorcycleCount = vehicles.filter(v => v.category === 'motorcycles').length

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header companyInfo={companyInfo || undefined} />
      
      <div className="container mx-auto px-4 py-8">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          carCount={carCount}
          motorcycleCount={motorcycleCount}
        />

        {filteredVehicles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {vehicles.length === 0 
                ? 'Nenhum veículo disponível no momento.' 
                : `Nenhum ${selectedCategory === 'cars' ? 'carro' : 'moto'} disponível.`
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onViewDetails={setSelectedVehicle}
              />
            ))}
          </div>
        )}

        {selectedVehicle && (
          <VehicleDetails
            vehicle={selectedVehicle}
            onClose={() => setSelectedVehicle(null)}
          />
        )}
      </div>
    </div>
  )
}

export default VehicleStore