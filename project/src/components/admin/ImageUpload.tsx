import React, { useState, useRef } from 'react'
import { Upload, Camera, Plus, X, Image as ImageIcon } from 'lucide-react'

interface ImageUploadProps {
  images: string[]
  onImagesChange: (images: string[]) => void
}

const ImageUpload: React.FC<ImageUploadProps> = ({ images, onImagesChange }) => {
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return

    setUploading(true)
    const newImages: string[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      if (file.type.startsWith('image/')) {
        try {
          const imageUrl = await convertFileToBase64(file)
          newImages.push(imageUrl)
        } catch (error) {
          console.error('Erro ao processar imagem:', error)
        }
      }
    }

    onImagesChange([...images, ...newImages])
    setUploading(false)
  }

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const addUrlImage = () => {
    const url = prompt('Digite a URL da imagem:')
    if (url && url.trim()) {
      onImagesChange([...images, url.trim()])
    }
  }

  const removeImage = (index: number) => {
    onImagesChange(images.filter((_, i) => i !== index))
  }

  const updateImageUrl = (index: number, url: string) => {
    const updatedImages = [...images]
    updatedImages[index] = url
    onImagesChange(updatedImages)
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Imagens do Veículo
      </label>

      {/* Botões de ação */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 flex items-center space-x-2 disabled:opacity-50"
        >
          <Upload className="h-4 w-4" />
          <span>Upload de Arquivos</span>
        </button>

        <button
          type="button"
          onClick={() => cameraInputRef.current?.click()}
          disabled={uploading}
          className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 flex items-center space-x-2 disabled:opacity-50"
        >
          <Camera className="h-4 w-4" />
          <span>Tirar Foto</span>
        </button>

        <button
          type="button"
          onClick={addUrlImage}
          className="bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600 flex items-center space-x-2"
        >
          <ImageIcon className="h-4 w-4" />
          <span>Adicionar URL</span>
        </button>
      </div>

      {/* Inputs ocultos */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFileUpload(e.target.files)}
        className="hidden"
      />

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => handleFileUpload(e.target.files)}
        className="hidden"
      />

      {/* Loading */}
      {uploading && (
        <div className="flex items-center justify-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Processando imagens...</span>
        </div>
      )}

      {/* Lista de imagens */}
      <div className="space-y-3">
        {images.map((image, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-md">
            <img
              src={image}
              alt={`Imagem ${index + 1}`}
              className="w-16 h-16 object-cover rounded-md"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyMEg0NFY0NEgyMFYyMFoiIHN0cm9rZT0iIzlDQTNBRiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+CjxjaXJjbGUgY3g9IjI4IiBjeT0iMjgiIHI9IjMiIGZpbGw9IiM5Q0EzQUYiLz4KPHBhdGggZD0iTTIwIDM2TDI4IDI4TDM2IDM2TDQ0IDI4VjQ0SDIwVjM2WiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K'
              }}
            />
            <div className="flex-1">
              <input
                type="url"
                value={image}
                onChange={(e) => updateImageUrl(index, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="URL da imagem"
              />
            </div>
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="bg-red-500 text-white p-2 rounded-md hover:bg-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-md">
          <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-500">Nenhuma imagem adicionada</p>
          <p className="text-sm text-gray-400">Use os botões acima para adicionar imagens</p>
        </div>
      )}
    </div>
  )
}

export default ImageUpload