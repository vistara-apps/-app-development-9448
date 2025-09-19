import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user] = useState({
    userId: '1',
    name: 'Alex Chen',
    email: 'alex@cre8tive.com',
    skills: ['UI/UX Design', 'Prototyping', 'User Research'],
    role: 'Lead Designer'
  })

  const [projects, setProjects] = useState([
    {
      projectId: '1',
      name: 'Mobile Banking App',
      description: 'Next-gen mobile banking experience with AI insights',
      startDate: '2024-01-15',
      endDate: '2024-04-15',
      status: 'active',
      progress: 65,
      team: ['Alex Chen', 'Sarah Kim', 'Mike Johnson', 'Lisa Wong'],
      tasks: 12,
      completedTasks: 8
    },
    {
      projectId: '2',
      name: 'E-commerce Platform',
      description: 'Modern e-commerce platform with AR try-on features',
      startDate: '2024-02-01',
      endDate: '2024-06-01',
      status: 'active',
      progress: 40,
      team: ['Alex Chen', 'David Park', 'Emma Thompson'],
      tasks: 18,
      completedTasks: 7
    },
    {
      projectId: '3',
      name: 'Healthcare Dashboard',
      description: 'Analytics dashboard for healthcare providers',
      startDate: '2023-11-01',
      endDate: '2024-01-31',
      status: 'completed',
      progress: 100,
      team: ['Alex Chen', 'Sarah Kim'],
      tasks: 15,
      completedTasks: 15
    }
  ])

  const [tasks, setTasks] = useState([
    {
      taskId: '1',
      projectId: '1',
      name: 'User Research & Personas',
      description: 'Conduct user interviews and create detailed personas',
      assignedUserId: '1',
      status: 'done',
      dueDate: '2024-02-01',
      dependencies: []
    },
    {
      taskId: '2',
      projectId: '1',
      name: 'Wireframe Design',
      description: 'Create low-fidelity wireframes for core screens',
      assignedUserId: '2',
      status: 'inProgress',
      dueDate: '2024-02-15',
      dependencies: ['1']
    },
    {
      taskId: '3',
      projectId: '1',
      name: 'High-fidelity Prototypes',
      description: 'Design interactive prototypes with micro-interactions',
      assignedUserId: '1',
      status: 'todo',
      dueDate: '2024-03-01',
      dependencies: ['2']
    }
  ])

  const [designs, setDesigns] = useState([
    {
      designId: '1',
      projectId: '1',
      name: 'Login Screen Concepts',
      content: 'AI-generated login screen variations',
      versionHistory: ['v1.0', 'v1.1', 'v1.2'],
      createdAt: '2024-01-20'
    }
  ])

  const [aiGenerations, setAiGenerations] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)

  const generateAIDesign = async (prompt) => {
    setIsGenerating(true)
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const newGeneration = {
      id: Date.now().toString(),
      prompt,
      variations: [
        { id: '1', url: '/api/placeholder/400/300', title: 'Variation 1' },
        { id: '2', url: '/api/placeholder/400/300', title: 'Variation 2' },
        { id: '3', url: '/api/placeholder/400/300', title: 'Variation 3' },
        { id: '4', url: '/api/placeholder/400/300', title: 'Variation 4' }
      ],
      createdAt: new Date().toISOString()
    }
    
    setAiGenerations(prev => [newGeneration, ...prev])
    setIsGenerating(false)
    
    return newGeneration
  }

  const value = {
    user,
    projects,
    setProjects,
    tasks,
    setTasks,
    designs,
    setDesigns,
    aiGenerations,
    generateAIDesign,
    isGenerating
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}