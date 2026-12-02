import { Transform } from 'class-transformer';
import {
  Equals,
  IsBoolean,
  IsEmail,
  IsIn,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

// Supprime les espaces de début et de fin
const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

// Supprime les espaces et met en minuscules (pour l'email)
const trimLower = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

export const REGISTER_ROLES = ['delegator', 'collaborator'] as const;
export type RegisterRole = (typeof REGISTER_ROLES)[number];

export class RegisterDto {
  @Transform(trim)
  @IsString()
  @Length(2, 100)
  lastName: string;

  @Transform(trim)
  @IsString()
  @Length(2, 100)
  firstNames: string;

  // Format international sans espace : +2290197123456
  @Transform(trim)
  @IsString()
  @Matches(/^\+[1-9]\d{7,14}$/)
  phone: string;

  @Transform(trimLower)
  @IsEmail()
  @MaxLength(254)
  email: string;

  @Transform(trim)
  @IsString()
  @Length(2, 100)
  profession: string;

  // 8 à 128 caractères, au moins une lettre et un chiffre.
  // Pas de @Transform : le mot de passe n'est jamais modifié.
  @IsString()
  @Length(8, 128)
  @Matches(/[A-Za-z]/, { message: 'PASSWORD_NEEDS_LETTER' })
  @Matches(/\d/, { message: 'PASSWORD_NEEDS_DIGIT' })
  password: string;

  // "admin" est refusé : il ne peut jamais être demandé à l'inscription
  @IsIn(REGISTER_ROLES)
  role: RegisterRole;

  @IsBoolean()
  @Equals(true)
  acceptTerms: boolean;
}