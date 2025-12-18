import { JSONFilePreset } from 'lowdb/node'

// Types
export interface User {
  id: string
  email: string
  password: string
  name: string
  isAdmin: boolean
  createdAt: string
  updatedAt: string
  usageCount: number
  lastActive: string
}

export interface AppSettings {
  websiteName: string
  logo: string
  description: string
  aiEnabled: boolean
  pricingText: string
  homepageContent: string
  maintenanceMode: boolean
  createdAt: string
  updatedAt: string
}

export interface AIRequest {
  id: string
  userId: string
  type: string
  input: any
  output: any
  status: 'pending' | 'processing' | 'completed' | 'failed'
  createdAt: string
  completedAt: string | null
}

export interface UploadedFile {
  id: string
  userId: string
  filename: string
  originalName: string
  path: string
  size: number
  mimeType: string
  uploadedAt: string
}

// Database schema
export interface Database {
  users: User[]
  settings: AppSettings[]
  aiRequests: AIRequest[]
  uploadedFiles: UploadedFile[]
}

// Initialize database
export async function initDatabase() {
  const defaultData: Database = {
    users: [],
    settings: [{
      websiteName: 'GEN-Z Generation Stronger',
      logo: '/logo.png',
      description: 'AI-powered content generation for the next generation',
      aiEnabled: true,
      pricingText: 'Starting at $9.99/month. No hidden fees.',
      homepageContent: '# Welcome to GEN-Z Generation Stronger\n\n## The future of AI-powered content creation\n\nStart generating amazing content with our cutting-edge AI technology.',
      maintenanceMode: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }],
    aiRequests: [],
    uploadedFiles: []
  }

  const db = await JSONFilePreset<Database>('data/db.json', defaultData)
  
  // Initialize admin user if not exists
  const adminExists = db.data.users.some(u => u.email === process.env.ADMIN_EMAIL)
  if (!adminExists) {
    db.data.users.push({
      id: 'admin-' + Date.now(),
      email: process.env.ADMIN_EMAIL || 'admin@genz.com',
      password: process.env.ADMIN_INITIAL_PASSWORD || 'admin123', // Will be hashed in production
      name: 'System Administrator',
      isAdmin: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      usageCount: 0,
      lastActive: new Date().toISOString()
    })
    await db.write()
  }

  return db
}