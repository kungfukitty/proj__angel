import mongoose from 'mongoose'

const SubmissionSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['newsletter', 'contact', 'partnerships'] },
  name: String,
  email: { type: String, required: true },
  message: String,
  company: String,
  website: String
}, { timestamps: true })

export default mongoose.model('Submission', SubmissionSchema)