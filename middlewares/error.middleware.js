const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;

  console.log(err.message || "Something went wrong");

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong",
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

export default errorHandler;
