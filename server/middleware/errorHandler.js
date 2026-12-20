function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || error.status || 500
  const message =
    process.env.NODE_ENV === 'production'
      ? 'Internal Server Error'
      : error.message

  res.status(statusCode).json({ message })
}

module.exports = errorHandler
