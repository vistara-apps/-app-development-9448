import React, { useState } from 'react'
import { 
  Download, 
  Heart, 
  Share2, 
  RefreshCw,
  Eye,
  Copy,
  MoreHorizontal
} from 'lucide-react'

export const AIResponder = ({ isGenerating, generations, variant = 'response' }) => {
  const [likedVariations, setLikedVariations] = useState(new Set())

  const toggleLike = (generationId, variationId) => {
    const key = `${generationId}-${variationId}`
    const newLiked = new Set(likedVariations)
    
    if (newLiked.has(key)) {
      newLiked.delete(key)
    } else {
      newLiked.add(key)
    }
    
    setLikedVariations(newLiked)
  }

  const isLiked = (generationId, variationId) => {
    return likedVariations.has(`${generationId}-${variationId}`)
  }

  if (isGenerating && variant === 'generating') {
    return (
      <div className="bg-dark-surface border border-dark-border rounded-lg p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <RefreshCw className="w-8 h-8 text-primary animate-spin" />
          </div>
          <h3 className="text-lg font-semibold text-dark-text mb-2">Generating Your Designs</h3>
          <p className="text-dark-text-secondary">
            Our AI is creating multiple design variations based on your prompt...
          </p>
          <div className="mt-6 flex justify-center">
            <div className="flex space-x-2">
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i}
                  className="w-3 h-3 bg-primary rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (isGenerating) {
    return (
      <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <RefreshCw className="w-5 h-5 text-primary animate-spin" />
          <h3 className="text-lg font-semibold text-dark-text">Generating Designs...</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="aspect-square bg-dark-surface-alt rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {generations.map((generation) => (
        <div key={generation.id} className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-dark-text mb-1">Design Variations</h3>
              <p className="text-sm text-dark-text-secondary">"{generation.prompt}"</p>
            </div>
            <span className="text-xs text-dark-text-secondary">
              {new Date(generation.createdAt).toLocaleTimeString()}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {generation.variations.map((variation) => (
              <div key={variation.id} className="group relative">
                <div className="aspect-square bg-gradient-to-br from-dark-surface-alt to-dark-border rounded-lg overflow-hidden">
                  {/* Placeholder for actual image */}
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                    <div className="text-center p-4">
                      <Eye className="w-8 h-8 text-primary mx-auto mb-2" />
                      <p className="text-sm text-dark-text">{variation.title}</p>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => toggleLike(generation.id, variation.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        isLiked(generation.id, variation.id) 
                          ? 'bg-red-500 text-white' 
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked(generation.id, variation.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button className="p-2 bg-white/20 text-white hover:bg-white/30 rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-white/20 text-white hover:bg-white/30 rounded-lg transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1 bg-black/50 text-white rounded">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Generation Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-dark-border">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-primary hover:text-blue-400 transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span className="text-sm">Regenerate</span>
              </button>
              <button className="flex items-center space-x-2 text-dark-text-secondary hover:text-dark-text transition-colors">
                <Copy className="w-4 h-4" />
                <span className="text-sm">Use Prompt</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-dark-text-secondary">
                {generation.variations.length} variations
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}