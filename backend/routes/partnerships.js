import { Router } from 'express'
import Submission from '../models/Submission.js'

const router = Router()

router.post('/', async (req, res) => {
  try {
    const { name, email, company, website, message } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' })
    }
    const doc = await Submission.create({ type: 'partnerships', name, email, company, website, message })
    res.json({ ok: true, id: doc._id })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router