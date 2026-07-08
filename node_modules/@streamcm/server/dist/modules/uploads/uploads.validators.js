import { z } from 'zod';
export const uploadInitiateSchema = z.object({
    title: z.string().min(1)
});
