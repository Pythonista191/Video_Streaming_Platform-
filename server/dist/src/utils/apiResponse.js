export function apiResponseSuccess(res, data, meta) {
    return res.status(200).json({ data, meta: meta ?? {} });
}
export function apiResponseError(res, code, message, status = 500) {
    return res.status(status).json({ error: { code, message } });
}
