import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      company_info: {
        Row: {
          id: string
          logo_url: string | null
          cnpj: string
          email: string
          phone: string
          address: string
          business_hours: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          logo_url?: string | null
          cnpj: string
          email: string
          phone: string
          address: string
          business_hours: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          logo_url?: string | null
          cnpj?: string
          email?: string
          phone?: string
          address?: string
          business_hours?: string
          updated_at?: string
        }
      }
      vehicles: {
        Row: {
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
          credit_card_installments: number | null
          whatsapp_number: string
          category: 'cars' | 'motorcycles'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          brand: string
          model: string
          year: number
          description: string
          images: string[]
          price: number
          payment_methods: string[]
          financing_available: boolean
          accepts_credit_card: boolean
          credit_card_installments?: number | null
          whatsapp_number: string
          category: 'cars' | 'motorcycles'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          brand?: string
          model?: string
          year?: number
          description?: string
          images?: string[]
          price?: number
          payment_methods?: string[]
          financing_available?: boolean
          accepts_credit_card?: boolean
          credit_card_installments?: number | null
          whatsapp_number?: string
          category?: 'cars' | 'motorcycles'
          updated_at?: string
        }
      }
    }
  }
}