const app = require('./app')
const connectDB = require('./config/db')

async function startServer() {
  try {
    await connectDB()

    const port = Number(process.env.PORT) || 5000
    app.listen(port, () => {
      console.log(`ApplyTrack API listening on port ${port}`)
    })
  } catch (error) {
    console.error(`Server startup failed: ${error.message}`)
    process.exit(1)
  }
}

startServer()
