export const success = (res: any, data: any, meta: any = {}) => res.json({ data, meta });
export const error = (res: any, message: string, status = 400) => res.status(status).json({ error: message });
