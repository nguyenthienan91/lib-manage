import { createZodDto } from 'nestjs-zod';
import { UserSchema } from '../../../generated/zod';

const CreateUserSchema = UserSchema.omit({ id: true });

export class CreateUserDto extends createZodDto(CreateUserSchema) {}
