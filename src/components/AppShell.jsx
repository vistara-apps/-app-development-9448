import React, { useState } from 'react'
import { 
  Home, 
  FolderOpen, 
  Sparkles, 
  Users, 
  Settings, 
  Bell,
  Search,
  Plus,
  ChevronDown
} from 'lucide-react'

export const AppShell = ({ children, currentView, onViewChange }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const navigation = [
    { name: 'Dashboard', icon: Home, key: 'dashboard' },
    { name: 'Projects', icon: FolderOpen, key: 'projects' },
    { name: 'AI Studio', icon: Sparkles, key: 'ai-studio' },
    { name: 'Collaboration', icon: Users, key: 'collaboration' },
    { name: 'Settings', icon: Settings, key: 'settings' }
  ]

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 bg-dark-surface border-r border-dark-border flex flex-col`}>
        {/* Logo */}
        <div className="p-4 border-b border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="text-lg font-semibold text-dark-text">Cre8tive Hub</h1>
                <p className="text-xs text-dark-text-secondary">Design Platform</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => (
            <button
              key={item.key}
              onClick={() => onViewChange(item.key)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                currentView === item.key
                  ? 'bg-primary text-white'
                  : 'text-dark-text-secondary hover:bg-dark-surface-alt hover:text-dark-text'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold text-white">AC</span>
            </div>
            {sidebarOpen && (
              <div className="flex-1">
                <p className="text-sm font-medium text-dark-text">Alex Chen</p>
                <p className="text-xs text-dark-text-secondary">Lead Designer</p>
              </div>
            )}
            {sidebarOpen && <ChevronDown className="w-4 h-4 text-dark-text-secondary" />}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-dark-surface border-b border-dark-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-dark-surface-alt rounded-lg transition-colors"
              >
                <div className="w-5 h-5 text-dark-text-secondary">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                  </svg>
                </div>
              </button>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-text-secondary" />
                <input
                  type="text"
                  placeholder="Search projects, tasks, or files..."
                  className="pl-10 pr-4 py-2 bg-dark-surface-alt border border-dark-border rounded-lg text-sm text-dark-text placeholder-dark-text-secondary focus:outline-none focus:border-primary w-96"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-dark-surface-alt rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-dark-text-secondary" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
              </button>
              
              <button className="flex items-center space-x-2 bg-primary hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors">
                <Plus className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">New Project</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}