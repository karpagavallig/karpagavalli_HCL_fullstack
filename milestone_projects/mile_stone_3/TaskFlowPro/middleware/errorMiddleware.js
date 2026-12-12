
const errorMiddleware = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    if (err.name === "ValidationError" || err.name === "CastError") {
        statusCode = 400;
    }

    if (err.code === 11000) {
        statusCode = 400;
        message = "Duplicate value detected";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorMiddleware;
