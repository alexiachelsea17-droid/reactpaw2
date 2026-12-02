import { z } from 'zod';

export const registerSchema = z.object({
    email: z.email(),
  password: z.string().min(8, 'Name minimal 8 karakter'),
})

export default registerSchema