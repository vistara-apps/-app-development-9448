import React from 'react'

export const CollaboratorAvatar = ({ name, size = 'default', className = '', variant = 'default' }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-8 h-8 text-xs'
      case 'lg':
        return 'w-12 h-12 text-base'
      default:
        return 'w-10 h-10 text-sm'
    }
  }

  const getVariantClasses = () => {
    switch (variant) {
      case 'group':
        return 'ring-2 ring-dark-surface'
      default:
        return ''
    }
  }

  const colors = [
    'bg-gradient-to-br from-blue-500 to-blue-600',
    'bg-gradient-to-br from-green-500 to-green-600',
    'bg-gradient-to-br from-purple-500 to-purple-600',
    'bg-gradient-to-br from-pink-500 to-pink-600',
    'bg-gradient-to-br from-yellow-500 to-yellow-600',
    'bg-gradient-to-br from-red-500 to-red-600',
  ]

  const colorIndex = name.length % colors.length
  const gradientClass = colors[colorIndex]

  return (
    <div 
      className={`
        ${getSizeClasses()} 
        ${gradientClass} 
        ${getVariantClasses()}
        ${className}
        rounded-full flex items-center justify-center font-semibold text-white
      `}
      title={name}
    >
      {getInitials(name)}
    </div>
  )
}