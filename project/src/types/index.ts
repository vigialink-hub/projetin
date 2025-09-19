export interface CompanyInfo {
  id: string
  logo_url?: string
  cnpj: string
  email: string
  phone: string
  address: string
  business_hours: string
  created_at: string
  updated_at: string
}

export interface Vehicle {
  id: string
  brand: string
  model: string
  year: number
  description: string
  images: string[]
  price: number
  payment_methods: string[]
  financing_available: boolean
  accepts_credit_card: boolean
  credit_card_installments?: number
  whatsapp_number: string
  category: 'cars' | 'motorcycles'
  created_at: string
  updated_at: string
}

export type VehicleCategory = 'cars' | 'motorcycles'