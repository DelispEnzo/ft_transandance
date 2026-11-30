import { IsEmail, IsString, Length, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: "L'email n'est pas valide" })
  email: string;

  @IsString()
  @Length(3, 20, { message: 'Le pseudo doit faire entre 3 et 20 caractères' })
  @Matches(/^[a-zA-Z0-9_]+$/, { message: 'Le pseudo ne peut contenir que des lettres, des chiffres et _'})
  username: string;

  @IsString()
  @MinLength(8, { message: 'Le mot de passe doit faire au moins 8 caractères' })
  @MaxLength(128, { message: 'Le mot de passe est trop long' })
  password: string;
}
