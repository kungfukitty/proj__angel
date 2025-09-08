import { Router } from 'express'
import Submission from '../models/Submission.js'

const router = Router()

router.post('/', async (req, res) => {
  try {
    const { email } = req.body
    if (!email) return res.status(400).json({ error: 'Email is required' })
    const doc = await Submission.create({ type: 'newsletter', email })
    res.json({ ok: true, id: doc._id })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router