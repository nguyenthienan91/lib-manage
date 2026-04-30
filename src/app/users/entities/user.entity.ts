import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export enum UserRole {
  ADMIN = 'admin',
  LIBRARIAN = 'librarian',
  READER = 'reader',
}

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  id!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ required: true })
  password!: string;

  @Prop({ trim: true })
  phoneNumber!: string;

  @Prop({ trim: true })
  identityNumber!: string;

  @Prop({ type: String, enum: ['male', 'female', 'other'], default: null })
  gender!: string | null;

  @Prop({ type: Date, default: null })
  dateOfBirth!: Date | null;

  @Prop({ type: String, trim: true, default: null })
  address!: string | null;

  @Prop({ trim: true })
  displayName!: string;

  @Prop({ type: String, trim: true, default: null })
  avatar!: string | null;

  @Prop({ type: String, enum: UserRole, default: UserRole.READER })
  role!: UserRole;

  @Prop({ default: false })
  isVerified!: boolean;

  @Prop({ default: true })
  isActive!: boolean;

  @Prop({ type: String, default: null })
  verifyToken!: string | null;

  @Prop({ type: Date, default: null })
  verifyTokenExpiresAt!: Date | null;

  @Prop({ type: String, default: null })
  resetPasswordOtp!: string | null;

  @Prop({ type: Date, default: null })
  resetPasswordOtpExpiresAt!: Date | null;

  @Prop({ type: String, default: null })
  resetPasswordToken!: string | null;

  @Prop({ type: Date, default: null })
  resetPasswordExpiresAt!: Date | null;

  @Prop({ default: false })
  _destroy!: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
