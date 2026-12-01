
import { IsOptional, IsString, Length, Matches } from 'class-validator';


export class UpdateProfileDto {
	@IsOptional()
	@IsString()
	@Length(3, 20, { message: 'Le pseudo doit faire entre 3 et 20 caractères' })
	@Matches(/^[a-zA-Z0-9_]+$/, { message: 'Le pseudo ne peut contenir que des lettres, des chiffres et _' })
	username?: string;
}
