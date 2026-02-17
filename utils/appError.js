class AppError extends Error {
    constructor(message, statusCode) {
        // If message is an object (like a Mongoose error), stringify or extract message
        const msg = typeof message === 'string' ? message : (message.message || "Something went wrong");
        super(msg);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;
