import { AppError } from "../error";

export const validate = (schema, source = 'body') => (req, res, next) => {
    const result = schema.safeParse(res[source] ?? {});
    if(!result.success){
        const details = result.error.issues.map((issue) => ({
            field: issue.path.join(''),
            message: issue.message
        }))
        throw new AppError(400, 'Validation failed', details)
    }
    req.validated = result.data;
    next();
}