import React from 'react'
import { Car, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { CompanyInfo } from '../../types'

interface HeaderProps {
  companyInfo?: CompanyInfo
  isAdminMode?: boolean
}

const Header: React.FC<HeaderProps> = ({ companyInfo, isAdminMode = false }) => {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            {companyInfo?.logo_url ? (
              <img 
                src={companyInfo.logo_url} 
                alt="Logo" 
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <div className="h-12 w-12 bg-orange-500 rounded-full flex items-center justify-center">
                <Car className="h-6 w-6 text-white" />
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold">
                {isAdminMode ? 'Painel Administrativo' : 'Juina Veículos Multimarcar'}
              </h1>
              {companyInfo?.cnpj && (
                <p className="text-blue-200">CNPJ: {companyInfo.cnpj}</p>
              )}
            </div>
          </div>
          
          {companyInfo && !isAdminMode && (
            <div className="flex flex-wrap items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>{companyInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>{companyInfo.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{companyInfo.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{companyInfo.business_hours}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header