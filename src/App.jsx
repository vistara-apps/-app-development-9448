import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { ProjectWorkspace } from './components/ProjectWorkspace'
import { AIDesignStudio } from './components/AIDesignStudio'
import { TeamCollaboration } from './components/TeamCollaboration'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)

  const handleViewChange = (view, project = null) => {
    setCurrentView(view)
    setSelectedProject(project)
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onViewChange={handleViewChange} />
      case 'project':
        return <ProjectWorkspace project={selectedProject} onViewChange={handleViewChange} />
      case 'ai-studio':
        return <AIDesignStudio onViewChange={handleViewChange} />
      case 'collaboration':
        return <TeamCollaboration onViewChange={handleViewChange} />
      default:
        return <Dashboard onViewChange={handleViewChange} />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-bg text-dark-text">
        <AppShell currentView={currentView} onViewChange={handleViewChange}>
          {renderContent()}
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App