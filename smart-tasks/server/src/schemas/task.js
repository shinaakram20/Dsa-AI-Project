import { z } from 'zod';

const status = z.enum(['todo', 'in-progress', 'done']);
export const createTaskSchema = z.object({
    title: z.string().trim().min(1, 'Title is required').max(200),
    description: z.string().trim().max(2000).optional(),
    status: status.optional(),
    dueDate: z.coerce.date().optional()
}).strict();

export const updateTaskSchema = createTaskSchema.partial().strict();

export const listTaskQuerySchema = z.object({
    status: status.optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20)
})
