import React, { useState } from 'react'
import { Car, Building, Link2, Settings } from 'lucide-react'
import CompanyInfoForm from './CompanyInfoForm'
import VehicleForm from './VehicleForm'
import VehicleList from './VehicleList'
import Header from '../common/Header'

type ActiveTab = 'company' | 'vehicles' | 'list' | 'link'

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('company')
  const [vehicleRefresh, setVehicleRefresh] = useState(0)

  const tabs = [
    { id: 'company' as ActiveTab, label: 'Dados da Concessionária', icon: Building },
    { id: 'vehicles' as ActiveTab, label: 'Cadastrar Veículos', icon: Car },
    { id: 'list' as ActiveTab, label: 'Listar Veículos', icon: Settings },
    { id: 'link' as ActiveTab, label: 'Link da Loja', icon: Link2 },
  ]

  const handleVehicleSaved = () => {
    setVehicleRefresh(prev => prev + 1)
  }

  const storeLinkUrl = `${window.location.origin}/`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(storeLinkUrl)
      alert('Link copiado para a área de transferência!')
    } catch (err) {
      console.error('Erro ao copiar:', err)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header isAdminMode />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap border-b border-gray-200 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="max-w-6xl">
          {activeTab === 'company' && <CompanyInfoForm />}
          {activeTab === 'vehicles' && <VehicleForm onSave={handleVehicleSaved} />}
          {activeTab === 'list' && <VehicleList refresh={vehicleRefresh} />}
          {activeTab === 'link' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-3 mb-6">
                <Link2 className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-800">Link da Loja Online</h2>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-md mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  Compartilhe este link com seus clientes para que eles visualizem os veículos da concessionária:
                </p>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={storeLinkUrl}
                    readOnly
                    className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-md focus:outline-none"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center space-x-2"
                  >
                    <Link2 className="h-4 w-4" />
                    <span>Copiar</span>
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <h3 className="font-semibold text-blue-800 mb-2">Como funciona:</h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Os dados da concessionária aparecem automaticamente no cabeçalho da loja</li>
                  <li>• Os veículos cadastrados são exibidos em tempo real</li>
                  <li>• Clientes podem ver detalhes e entrar em contato via WhatsApp</li>
                  <li>• O layout é responsivo para todos os dispositivos</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminPanel