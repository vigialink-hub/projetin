import React, { useState } from 'react'
import { Save, Plus, Minus } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { Vehicle, VehicleCategory } from '../../types'
import ImageUpload from './ImageUpload'

interface VehicleFormProps {
  onSave: () => void
}

const VehicleForm: React.FC<VehicleFormProps> = ({ onSave }) => {
  const [vehicle, setVehicle] = useState<Partial<Vehicle>>({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    description: '',
    images: [''],
    price: 0,
    payment_methods: [''],
    financing_available: false,
    accepts_credit_card: false,
    credit_card_installments: null,
    whatsapp_number: '+55 66 3566-5510',
    category: 'cars'
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const vehicleData = {
        ...vehicle,
        images: vehicle.images?.filter(img => img.trim() !== '') || [],
        payment_methods: vehicle.payment_methods?.filter(method => method.trim() !== '') || [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      const { error } = await supabase
        .from('vehicles')
        .insert([vehicleData])

      if (error) throw error

      setMessage('Veículo cadastrado com sucesso!')
      resetForm()
      onSave()
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Erro ao salvar veículo:', error)
      setMessage('Erro ao cadastrar veículo')
    } finally {
      setSaving(false)
    }
  }

  const resetForm = () => {
    setVehicle({
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      description: '',
      images: [''],
      price: 0,
      payment_methods: [''],
      financing_available: false,
      accepts_credit_card: false,
      credit_card_installments: null,
      whatsapp_number: '+55 66 3566-5510',
      category: 'cars'
    })
  }

  const handleImagesChange = (images: string[]) => {
    setVehicle(prev => ({
      ...prev,
      images
    }))
  }

  const addPaymentMethod = () => {
    setVehicle(prev => ({
      ...prev,
      payment_methods: [...(prev.payment_methods || []), '']
    }))
  }

  const removePaymentMethod = (index: number) => {
    setVehicle(prev => ({
      ...prev,
      payment_methods: prev.payment_methods?.filter((_, i) => i !== index)
    }))
  }

  const updatePaymentMethod = (index: number, value: string) => {
    setVehicle(prev => ({
      ...prev,
      payment_methods: prev.payment_methods?.map((method, i) => i === index ? value : method)
    }))
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Cadastrar Novo Veículo</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Marca *
            </label>
            <input
              type="text"
              value={vehicle.brand || ''}
              onChange={(e) => setVehicle(prev => ({ ...prev, brand: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Modelo *
            </label>
            <input
              type="text"
              value={vehicle.model || ''}
              onChange={(e) => setVehicle(prev => ({ ...prev, model: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ano *
            </label>
            <input
              type="number"
              value={vehicle.year || ''}
              onChange={(e) => setVehicle(prev => ({ ...prev, year: parseInt(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1900"
              max={new Date().getFullYear() + 1}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoria *
            </label>
            <select
              value={vehicle.category || 'cars'}
              onChange={(e) => setVehicle(prev => ({ ...prev, category: e.target.value as VehicleCategory }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="cars">Carros</option>
              <option value="motorcycles">Motos</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preço (R$) *
            </label>
            <input
              type="number"
              value={vehicle.price || ''}
              onChange={(e) => setVehicle(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              WhatsApp *
            </label>
            <input
              type="tel"
              value={vehicle.whatsapp_number || ''}
              onChange={(e) => setVehicle(prev => ({ ...prev, whatsapp_number: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+55 66 3566-5510"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descrição *
          </label>
          <textarea
            value={vehicle.description || ''}
            onChange={(e) => setVehicle(prev => ({ ...prev, description: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            placeholder="Descreva os detalhes do veículo (automático/manual, portas, etc.)"
            required
          />
        </div>

        <ImageUpload
          images={vehicle.images || []}
          onImagesChange={handleImagesChange}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Formas de Pagamento
          </label>
          {vehicle.payment_methods?.map((method, index) => (
            <div key={index} className="flex space-x-2 mb-2">
              <input
                type="text"
                value={method}
                onChange={(e) => updatePaymentMethod(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: À vista, Financiamento"
              />
              {vehicle.payment_methods!.length > 1 && (
                <button
                  type="button"
                  onClick={() => removePaymentMethod(index)}
                  className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600"
                >
                  <Minus className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addPaymentMethod}
            className="bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Adicionar Forma de Pagamento</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={vehicle.financing_available || false}
              onChange={(e) => setVehicle(prev => ({ ...prev, financing_available: e.target.checked }))}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">
              Apto para financiamento
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              checked={vehicle.accepts_credit_card || false}
              onChange={(e) => setVehicle(prev => ({ ...prev, accepts_credit_card: e.target.checked }))}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">
              Aceita cartão de crédito
            </label>
          </div>
        </div>

        {vehicle.accepts_credit_card && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Número de parcelas no cartão
            </label>
            <input
              type="number"
              value={vehicle.credit_card_installments || ''}
              onChange={(e) => setVehicle(prev => ({ ...prev, credit_card_installments: parseInt(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
              max="24"
            />
          </div>
        )}

        {message && (
          <div className={`p-3 rounded-md ${
            message.includes('sucesso') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {saving ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <>
              <Save className="h-5 w-5" />
              <span>Cadastrar Veículo</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default VehicleForm