import {
    IsString,
    IsDateString,
    IsEnum,
    IsBoolean,
    IsNumber, IsOptional,MaxLength,
    MinLength
} from 'class-validator';
import { Categoria } from './../../enum/categoria.enum';

export class CreateLibroDto {
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    titulo: string;

    @IsString()
    @MinLength(3)
    @MaxLength(255)
    autor: string;

    @IsDateString()
    fecha_publicacion: string;

    @IsEnum(Categoria)
    @IsOptional()
    categoria?: Categoria;

    @IsBoolean()
    @IsOptional()
    disponibilidad?: boolean;

    @IsNumber()
    id_biblioteca: number;
}