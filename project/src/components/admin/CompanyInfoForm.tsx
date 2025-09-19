import React, { useState, useEffect } from 'react'
import { Save, Upload } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { CompanyInfo } from '../../types'
import LoadingSpinner from '../common/LoadingSpinner'

const CompanyInfoForm: React.FC = () => {
  const [companyInfo, setCompanyInfo] = useState<Partial<CompanyInfo>>({
    cnpj: '',
    email: '',
    phone: '+55 66 3566-5510',
    address: '',
    business_hours: '',
    logo_url: ''
  })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchCompanyInfo()
  }, [])

  const fetchCompanyInfo = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('company_info')
        .select('*')
        .single()

      if (error && error.code !== 'PGRST116') {
        throw error
      }

      if (data) {
        setCompanyInfo(data)
      }
    } catch (error) {
      console.error('Erro ao carregar informações da empresa:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const dataToSave = {
        ...companyInfo,
        updated_at: new Date().toISOString()
      }

      const { data: existingData } = await supabase
        .from('company_info')
        .select('id')
        .single()

      if (existingData) {
        const { error } = await supabase
          .from('company_info')
          .update(dataToSave)
          .eq('id', existingData.id)

        if (error) throw error
      } else {
        const { error } = await supabase
          .from('company_info')
          .insert([dataToSave])

        if (error) throw error
      }

      setMessage('Informações da empresa salvas com sucesso!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Erro ao salvar:', error)
      setMessage('Erro ao salvar informações da empresa')
    } finally {
      setSaving(false)
    }
  }

  const handleInputChange = (field: keyof CompanyInfo, value: string) => {
    setCompanyInfo(prev => ({ ...prev, [field]: value }))
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Upload className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Informações da Concessionária</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL da Logo
            </label>
            <input
              type="url"
              value={companyInfo.logo_url || ''}
              onChange={(e) => handleInputChange('logo_url', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://exemplo.com/logo.png"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CNPJ *
            </label>
            <input
              type="text"
              value={companyInfo.cnpj || ''}
              onChange={(e) => handleInputChange('cnpj', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="00.000.000/0000-00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={companyInfo.email || ''}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="contato@empresa.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Telefone *
            </label>
            <input
              type="tel"
              value={companyInfo.phone || ''}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+55 66 3566-5510"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Endereço *
          </label>
          <input
            type="text"
            value={companyInfo.address || ''}
            onChange={(e) => handleInputChange('address', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Rua, Número, Bairro, Cidade - Estado"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Horário de Atendimento *
          </label>
          <input
            type="text"
            value={companyInfo.business_hours || ''}
            onChange={(e) => handleInputChange('business_hours', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Segunda à Sexta: 8h às 18h"
            required
          />
        </div>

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
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {saving ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <>
              <Save className="h-5 w-5" />
              <span>Salvar Informações da Concessionária</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default CompanyInfoForm