export class AppError extends Error {
    code;
    status;
    constructor(code, message, status = 500) {
        super(message);
        this.code = code;
        this.status = status;
    }
}
export function errorHandler(err, req, res, next) {
    if (err instanceof AppError) {
        return res.status(err.status).json({ error: { code: err.code, message: err.message } });
    }
    return res.status(500).json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Unexpected error' } });
}
