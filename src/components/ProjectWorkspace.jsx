import React, { useState } from 'react'
import { TaskItem } from './TaskItem'
import { CollaboratorAvatar } from './CollaboratorAvatar'
import { useApp } from '../context/AppContext'
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  Clock, 
  MoreHorizontal,
  Plus,
  Filter,
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  MessageCircle
} from 'lucide-react'

export const ProjectWorkspace = ({ project, onViewChange }) => {
  const { tasks } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  if (!project) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <h2 className="text-xl text-dark-text mb-2">No Project Selected</h2>
          <p className="text-dark-text-secondary mb-4">Please select a project to view its workspace.</p>
          <button 
            onClick={() => onViewChange('dashboard')}
            className="bg-primary text-white px-4 py-2 rounded-lg"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const projectTasks = tasks.filter(task => task.projectId === project.projectId)
  const todoTasks = projectTasks.filter(task => task.status === 'todo')
  const inProgressTasks = projectTasks.filter(task => task.status === 'inProgress')
  const doneTasks = projectTasks.filter(task => task.status === 'done')

  const tabs = [
    { id: 'overview', name: 'Overview', icon: FileText },
    { id: 'tasks', name: 'Tasks', icon: CheckCircle2 },
    { id: 'team', name: 'Team', icon: Users },
    { id: 'files', name: 'Files', icon: FileText }
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <button 
            onClick={() => onViewChange('dashboard')}
            className="p-2 hover:bg-dark-surface-alt rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-dark-text-secondary" />
          </button>
          
          <div className="flex-1">
            <h1 className="text-h1 text-dark-text">{project.name}</h1>
            <p className="text-dark-text-secondary">{project.description}</p>
          </div>

          <button className="p-2 hover:bg-dark-surface-alt rounded-lg transition-colors">
            <MoreHorizontal className="w-5 h-5 text-dark-text-secondary" />
          </button>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Progress</p>
                <p className="text-2xl font-bold text-dark-text">{project.progress}%</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>

          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Tasks</p>
                <p className="text-2xl font-bold text-dark-text">{project.completedTasks}/{project.tasks}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Team</p>
                <p className="text-2xl font-bold text-dark-text">{project.team.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </div>

          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">Due Date</p>
                <p className="text-lg font-semibold text-dark-text">
                  {new Date(project.endDate).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-yellow-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-dark-border">
          <nav className="flex space-x-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-dark-text-secondary hover:text-dark-text hover:border-dark-border'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Project Timeline */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">Project Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-dark-text">Project Started</p>
                      <p className="text-xs text-dark-text-secondary">{new Date(project.startDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-dark-text">Current Phase</p>
                      <p className="text-xs text-dark-text-secondary">Design & Prototyping</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-dark-border rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-dark-text-secondary">Project Deadline</p>
                      <p className="text-xs text-dark-text-secondary">{new Date(project.endDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CollaboratorAvatar name="Sarah Kim" size="sm" />
                    <div className="flex-1">
                      <p className="text-sm text-dark-text">Updated wireframes for mobile screens</p>
                      <p className="text-xs text-dark-text-secondary">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CollaboratorAvatar name="Mike Johnson" size="sm" />
                    <div className="flex-1">
                      <p className="text-sm text-dark-text">Completed user research analysis</p>
                      <p className="text-xs text-dark-text-secondary">4 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CollaboratorAvatar name="Alex Chen" size="sm" />
                    <div className="flex-1">
                      <p className="text-sm text-dark-text">Added new design variations</p>
                      <p className="text-xs text-dark-text-secondary">1 day ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Team Members */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">Team Members</h3>
                <div className="space-y-3">
                  {project.team.map((member, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CollaboratorAvatar name={member} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-dark-text">{member}</p>
                        <p className="text-xs text-dark-text-secondary">Designer</p>
                      </div>
                      <button className="p-1 hover:bg-dark-surface-alt rounded">
                        <MessageCircle className="w-4 h-4 text-dark-text-secondary" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center space-x-3 p-3 bg-dark-surface-alt hover:bg-dark-border rounded-lg transition-colors">
                    <Plus className="w-4 h-4 text-accent" />
                    <span className="text-sm text-dark-text">Add New Task</span>
                  </button>
                  <button 
                    onClick={() => onViewChange('ai-studio')}
                    className="w-full flex items-center space-x-3 p-3 bg-dark-surface-alt hover:bg-dark-border rounded-lg transition-colors"
                  >
                    <span className="text-accent text-sm">✨</span>
                    <span className="text-sm text-dark-text">Generate AI Design</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 bg-dark-surface-alt hover:bg-dark-border rounded-lg transition-colors">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-sm text-dark-text">Invite Collaborator</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-text">Project Tasks</h2>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search tasks..."
                    className="pl-10 pr-4 py-2 bg-dark-surface-alt border border-dark-border rounded-lg text-sm"
                  />
                </div>
                <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg">
                  <Plus className="w-4 h-4" />
                  <span>Add Task</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* To Do */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-dark-text">To Do</h3>
                  <span className="text-sm text-dark-text-secondary bg-dark-surface-alt px-2 py-1 rounded">
                    {todoTasks.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {todoTasks.map(task => (
                    <TaskItem key={task.taskId} task={task} variant="todo" />
                  ))}
                </div>
              </div>

              {/* In Progress */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-dark-text">In Progress</h3>
                  <span className="text-sm text-dark-text-secondary bg-dark-surface-alt px-2 py-1 rounded">
                    {inProgressTasks.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {inProgressTasks.map(task => (
                    <TaskItem key={task.taskId} task={task} variant="inProgress" />
                  ))}
                </div>
              </div>

              {/* Done */}
              <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-dark-text">Done</h3>
                  <span className="text-sm text-dark-text-secondary bg-dark-surface-alt px-2 py-1 rounded">
                    {doneTasks.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {doneTasks.map(task => (
                    <TaskItem key={task.taskId} task={task} variant="done" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.team.map((member, index) => (
              <div key={index} className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <CollaboratorAvatar name={member} size="lg" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-dark-text">{member}</h3>
                    <p className="text-dark-text-secondary">UI/UX Designer</p>
                    <div className="flex items-center space-x-4 mt-3">
                      <div className="text-sm">
                        <span className="text-dark-text-secondary">Tasks: </span>
                        <span className="text-dark-text font-medium">3 active</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-dark-text-secondary">Workload: </span>
                        <span className="text-accent font-medium">Normal</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 mt-4">
                      <button className="bg-primary text-white px-3 py-1 rounded text-sm">
                        Message
                      </button>
                      <button className="border border-dark-border text-dark-text px-3 py-1 rounded text-sm hover:bg-dark-surface-alt">
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'files' && (
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-dark-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-text mb-2">No Files Yet</h3>
              <p className="text-dark-text-secondary mb-4">
                Upload design files, documents, and assets for this project.
              </p>
              <button className="bg-primary text-white px-4 py-2 rounded-lg">
                Upload Files
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}