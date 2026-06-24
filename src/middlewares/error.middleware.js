export function errorMiddleware(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  console.error(error);

  res.status(statusCode).json({
    message: error.message || "Error interno del servidor"
  });
}