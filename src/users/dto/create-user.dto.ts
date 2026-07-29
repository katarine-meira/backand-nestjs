import { IsEmail, IsString, MaxLength } from "class-validator";

export class CreateUserDto {
    //usar as decorators para validar
    @IsString({message: 'O nome deve ser uma string'})
    @MaxLength(100, {message: 'O nome deve ter no máximo 100 caracteres'})
    name!: string;

    @IsEmail({}, {message: 'Esse email é inválido'})  //o requisito de validação de email
    email!: string 
}
