import React from 'react'
import { Car, Bike } from 'lucide-react'
import { VehicleCategory } from '../../types'

interface CategoryFilterProps {
  selectedCategory: VehicleCategory | 'all'
  onCategoryChange: (category: VehicleCategory | 'all') => void
  carCount: number
  motorcycleCount: number
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategoryChange,
  carCount,
  motorcycleCount
}) => {
  const categories = [
    { id: 'all' as const, label: 'Todos', icon: null, count: carCount + motorcycleCount },
    { id: 'cars' as const, label: 'Carros', icon: Car, count: carCount },
    { id: 'motorcycles' as const, label: 'Motos', icon: Bike, count: motorcycleCount },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Categorias</h2>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {Icon && <Icon className="h-4 w-4" />}
              <span>{category.label}</span>
              <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
                {category.count}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CategoryFilter