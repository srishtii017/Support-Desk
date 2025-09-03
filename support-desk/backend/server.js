const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const cors = require("cors");

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors());

// Connect DB
connectDB()

app.get('/', (req, res) => {
  res.send('API is running...')
})

app.use('/api/users', require("./routes/userRoutes"))
app.use('/api/tickets', require("./routes/ticketRoutes"))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
