import React, { useState } from 'react'
import { AIResponder } from './AIResponder'
import { useApp } from '../context/AppContext'
import { 
  Sparkles, 
  Download, 
  Heart, 
  Share2, 
  RefreshCw,
  Image,
  Type,
  Palette,
  Layout
} from 'lucide-react'

export const AIDesignStudio = ({ onViewChange }) => {
  const { aiGenerations, generateAIDesign, isGenerating } = useApp()
  const [prompt, setPrompt] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ui')

  const categories = [
    { id: 'ui', name: 'UI Components', icon: Layout },
    { id: 'icons', name: 'Icons', icon: Image },
    { id: 'logos', name: 'Logos', icon: Type },
    { id: 'colors', name: 'Color Palettes', icon: Palette }
  ]

  const promptSuggestions = {
    ui: [
      'Modern login screen with gradient background',
      'Minimalist dashboard with dark theme',
      'Mobile app navigation with bottom tabs',
      'Card-based user profile interface'
    ],
    icons: [
      'Set of financial app icons in line style',
      'Social media icons with rounded corners',
      'Weather app icons with subtle shadows',
      'E-commerce category icons'
    ],
    logos: [
      'Tech startup logo with geometric shapes',
      'Creative agency logo with artistic flair',
      'Eco-friendly brand logo with nature elements',
      'Finance app logo with trust symbols'
    ],
    colors: [
      'Calming color palette for meditation app',
      'Energetic colors for fitness application',
      'Professional palette for business tool',
      'Warm colors for food delivery app'
    ]
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    await generateAIDesign(prompt)
    setPrompt('')
  }

  const handleSuggestionClick = (suggestion) => {
    setPrompt(suggestion)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-h1 text-dark-text mb-2 flex items-center space-x-3">
          <Sparkles className="w-8 h-8 text-accent" />
          <span>AI Design Studio</span>
        </h1>
        <p className="text-dark-text-secondary">
          Generate stunning design variations using AI. Describe what you need and let AI create multiple options for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Categories */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'text-dark-text-secondary hover:bg-dark-surface-alt hover:text-dark-text'
                  }`}
                >
                  <category.icon className="w-5 h-5" />
                  <span className="text-sm">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Suggestions */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Suggestions</h3>
            <div className="space-y-2">
              {promptSuggestions[selectedCategory].map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full p-3 text-left text-sm text-dark-text-secondary hover:bg-dark-surface-alt hover:text-dark-text rounded-lg transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Prompt Input */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Describe Your Design</h3>
            
            <div className="space-y-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the design you want to create... Be specific about style, colors, layout, and purpose."
                className="w-full h-32 p-4 bg-dark-surface-alt border border-dark-border rounded-lg text-dark-text placeholder-dark-text-secondary resize-none focus:outline-none focus:border-primary"
              />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-dark-text-secondary">
                    {prompt.length}/500 characters
                  </span>
                </div>
                
                <button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  className="flex items-center space-x-2 bg-primary hover:bg-blue-600 disabled:bg-dark-surface-alt disabled:text-dark-text-secondary px-6 py-3 rounded-lg transition-colors"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Designs</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* AI Responder */}
          {(isGenerating || aiGenerations.length > 0) && (
            <AIResponder 
              isGenerating={isGenerating}
              generations={aiGenerations}
            />
          )}

          {/* Empty State */}
          {!isGenerating && aiGenerations.length === 0 && (
            <div className="bg-dark-surface border border-dark-border rounded-lg p-12 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-dark-text mb-2">Ready to Create?</h3>
              <p className="text-dark-text-secondary mb-4">
                Enter a design prompt above to generate AI-powered design variations.
              </p>
              <p className="text-sm text-dark-text-secondary">
                Try something like: "Modern mobile app login screen with dark theme and gradient background"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}