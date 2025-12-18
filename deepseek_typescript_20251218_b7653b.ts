import { initDatabase } from '../database/schema'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const SALT_ROUNDS = 10

export async function authenticateUser(email: string, password: string) {
  const db = await initDatabase()
  const user = db.data.users.find(u => u.email === email)
  
  if (!user) {
    return { success: false, message: 'User not found' }
  }

  // In production, use bcrypt.compare
  // For demo, use simple comparison
  if (user.password !== password) {
    return { success: false, message: 'Invalid password' }
  }

  // Update last active
  user.lastActive = new Date().toISOString()
  await db.write()

  // Create JWT token
  const token = jwt.sign(
    { 
      id: user.id, 
      email: user.email, 
      isAdmin: user.isAdmin,
      name: user.name 
    },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  )

  return { 
    success: true, 
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      isAdmin: user.isAdmin
    },
    token 
  }
}

export async function createUser(email: string, password: string, name: string) {
  const db = await initDatabase()
  
  // Check if user exists
  const existingUser = db.data.users.find(u => u.email === email)
  if (existingUser) {
    return { success: false, message: 'User already exists' }
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS)

  // Create new user
  const newUser = {
    id: 'user-' + Date.now(),
    email,
    password: hashedPassword,
    name,
    isAdmin: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    usageCount: 0,
    lastActive: new Date().toISOString()
  }

  db.data.users.push(newUser)
  await db.write()

  // Create JWT token
  const token = jwt.sign(
    { 
      id: newUser.id, 
      email: newUser.email, 
      isAdmin: newUser.isAdmin,
      name: newUser.name 
    },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  )

  return { 
    success: true, 
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      isAdmin: newUser.isAdmin
    },
    token 
  }
}

export function verifyToken(token: string) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any
    return { valid: true, data: decoded }
  } catch (error) {
    return { valid: false, error: 'Invalid token' }
  }
}