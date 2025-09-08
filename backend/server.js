import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

import newsletterRoutes from './routes/newsletter.js'
import contactRoutes from './routes/contact.js'
import partnershipsRoutes from './routes/partnerships.js'

dotenv.config()

const app = express()

// Security + logging
app.use(helmet())
app.use(morgan('tiny'))

// CORS
const allowed = (process.env.CORS_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean)
app.use(cors({
  origin: function (origin, cb) {
    if (!origin) return cb(null, true)
    if (allowed.includes(origin)) return cb(null, true)
    return cb(new Error('Not allowed by CORS'), false)
  }
}))

// Body parsing
app.use(express.json({ limit: '1mb' }))

// Rate limit
const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 })
app.use(limiter)

// Mongo
const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) {
  console.warn('MONGODB_URI not set; attempting to start without DB (routes will fail on write).')
} else {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('Mongo connected'))
    .catch(err => console.error('Mongo connection error', err))
}

// Routes
app.get('/health', (req, res) => res.json({ ok: true }))
app.use('/api/newsletter', newsletterRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/partnerships', partnershipsRoutes)

const PORT = process.env.PORT || 8080
app.listen(PORT, () => console.log(`API listening on :${PORT}`))