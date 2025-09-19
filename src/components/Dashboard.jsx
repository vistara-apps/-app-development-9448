import React from 'react'
import { ProjectCard } from './ProjectCard'
import { TaskItem } from './TaskItem'
import { CollaboratorAvatar } from './CollaboratorAvatar'
import { useApp } from '../context/AppContext'
import { 
  TrendingUp, 
  Clock, 
  Users, 
  CheckCircle2,
  ArrowRight,
  Calendar,
  BarChart3
} from 'lucide-react'

export const Dashboard = ({ onViewChange }) => {
  const { projects, tasks, user } = useApp()

  const activeProjects = projects.filter(p => p.status === 'active')
  const completedProjects = projects.filter(p => p.status === 'completed')
  const pendingTasks = tasks.filter(t => t.status === 'todo' || t.status === 'inProgress')
  const totalTeamMembers = [...new Set(projects.flatMap(p => p.team))].length

  const stats = [
    {
      label: 'Active Projects',
      value: activeProjects.length,
      icon: TrendingUp,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Pending Tasks',
      value: pendingTasks.length,
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10'
    },
    {
      label: 'Team Members',
      value: totalTeamMembers,
      icon: Users,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Completed',
      value: completedProjects.length,
      icon: CheckCircle2,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10'
    }
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-h1 text-dark-text mb-2">
          Welcome back, {user.name} 👋
        </h1>
        <p className="text-dark-text-secondary">
          Here's what's happening with your projects today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-2xl font-bold text-dark-text">{stat.value}</span>
            </div>
            <p className="text-sm text-dark-text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Projects */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-h3 text-dark-text">Active Projects</h2>
            <button 
              onClick={() => onViewChange('projects')}
              className="flex items-center space-x-2 text-primary hover:text-blue-400 transition-colors"
            >
              <span className="text-sm">View all</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid gap-4">
            {activeProjects.map(project => (
              <ProjectCard 
                key={project.projectId} 
                project={project} 
                variant="active"
                onClick={() => onViewChange('project', project)}
              />
            ))}
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6">
          {/* Recent Tasks */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-dark-text">Recent Tasks</h3>
              <Calendar className="w-5 h-5 text-dark-text-secondary" />
            </div>
            
            <div className="space-y-3">
              {pendingTasks.slice(0, 3).map(task => (
                <TaskItem key={task.taskId} task={task} variant={task.status} />
              ))}
            </div>
            
            <button className="w-full mt-4 text-sm text-primary hover:text-blue-400 transition-colors">
              View all tasks
            </button>
          </div>

          {/* Team Activity */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-dark-text">Team Activity</h3>
              <BarChart3 className="w-5 h-5 text-dark-text-secondary" />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CollaboratorAvatar name="Sarah Kim" size="sm" />
                <div className="flex-1">
                  <p className="text-sm text-dark-text">Updated wireframes</p>
                  <p className="text-xs text-dark-text-secondary">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <CollaboratorAvatar name="Mike Johnson" size="sm" />
                <div className="flex-1">
                  <p className="text-sm text-dark-text">Completed user research</p>
                  <p className="text-xs text-dark-text-secondary">4 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <CollaboratorAvatar name="Lisa Wong" size="sm" />
                <div className="flex-1">
                  <p className="text-sm text-dark-text">Added new prototype</p>
                  <p className="text-xs text-dark-text-secondary">1 day ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <button 
                onClick={() => onViewChange('ai-studio')}
                className="w-full flex items-center space-x-3 p-3 bg-dark-surface-alt hover:bg-dark-border rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                  <span className="text-accent text-sm">✨</span>
                </div>
                <span className="text-sm text-dark-text">Generate AI Design</span>
              </button>
              
              <button 
                onClick={() => onViewChange('collaboration')}
                className="w-full flex items-center space-x-3 p-3 bg-dark-surface-alt hover:bg-dark-border rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm text-dark-text">Start Collaboration</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}