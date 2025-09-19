import React from 'react'
import { CollaboratorAvatar } from './CollaboratorAvatar'
import { Calendar, Users, CheckCircle2, Clock } from 'lucide-react'

export const ProjectCard = ({ project, variant = 'default', onClick }) => {
  const isActive = variant === 'active'
  const isCompleted = variant === 'completed'

  const getStatusColor = () => {
    switch (project.status) {
      case 'active':
        return 'text-accent'
      case 'completed':
        return 'text-green-500'
      case 'on-hold':
        return 'text-yellow-500'
      default:
        return 'text-dark-text-secondary'
    }
  }

  const getStatusIcon = () => {
    switch (project.status) {
      case 'active':
        return Clock
      case 'completed':
        return CheckCircle2
      default:
        return Clock
    }
  }

  const StatusIcon = getStatusIcon()

  return (
    <div 
      onClick={onClick}
      className="bg-dark-surface border border-dark-border rounded-lg p-6 hover:border-primary/50 transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-dark-text group-hover:text-primary transition-colors mb-2">
            {project.name}
          </h3>
          <p className="text-sm text-dark-text-secondary line-clamp-2">
            {project.description}
          </p>
        </div>
        
        <div className={`flex items-center space-x-1 ${getStatusColor()}`}>
          <StatusIcon className="w-4 h-4" />
          <span className="text-sm capitalize">{project.status}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-dark-text-secondary">Progress</span>
          <span className="text-sm font-medium text-dark-text">{project.progress}%</span>
        </div>
        <div className="w-full bg-dark-surface-alt rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Project Meta */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-dark-text-secondary">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">
              {new Date(project.endDate).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </span>
          </div>
          
          <div className="flex items-center space-x-1 text-dark-text-secondary">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm">{project.completedTasks}/{project.tasks}</span>
          </div>
        </div>

        {/* Team Avatars */}
        <div className="flex items-center space-x-1">
          {project.team.slice(0, 3).map((member, index) => (
            <CollaboratorAvatar 
              key={index} 
              name={member} 
              size="sm"
              className={index > 0 ? '-ml-2' : ''}
            />
          ))}
          {project.team.length > 3 && (
            <div className="w-8 h-8 bg-dark-surface-alt border-2 border-dark-surface rounded-full flex items-center justify-center -ml-2">
              <span className="text-xs text-dark-text-secondary">+{project.team.length - 3}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}