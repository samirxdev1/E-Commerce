const errorHandler = (err, req, res, next) => {
  console.error('❌ Error Logged:', err.message);

  // Catch duplicate entry errors from MySQL (e.g., trying to register an email twice)
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'This resource or email already exists.' });
  }

  // Catch invalid database parameters or syntax errors
  if (err.code === 'ER_BAD_FIELD_ERROR' || err.name === 'ValidationError') {
    return res.status(400).json({ error: 'Bad request parameters or invalid data structure.' });
  }

  // Default fallback for unhandled exceptions
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
};

module.exports = errorHandler;
