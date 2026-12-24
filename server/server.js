import employeeRoutes from './routes/employee.routes.js'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import 'dotenv/config'
import adminRoutes from './routes/admin.routes.js'
import taskRoutes from './routes/task.routes.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api/employee', employeeRoutes)

app.use('/api/admin', adminRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connect ho gaya')
    app.listen(PORT, () => console.log(`Server chal raha hai port ${PORT} pe`))
  })
  .catch((err) => console.log('MongoDB error:', err.message))