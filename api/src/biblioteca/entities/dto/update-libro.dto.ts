import { 
    IsString, 
    IsDateString, IsEnum, 
    IsBoolean, IsNumber, IsOptional,
    MaxLength,
    MinLength
} from 'class-validator';
import { Categoria } from './../../enum/categoria.enum';

export class UpdateLibroDto {
    @IsString()
    @MinLength(1)
    @MaxLength(255)
    @IsOptional()
    titulo?: string;

    @IsString()
    @MinLength(3)
    @MaxLength(255)
    @IsOptional()
    autor?: string;

    @IsDateString()
    @IsOptional()
    fecha_publicacion?: string;

    @IsEnum(Categoria)
    @IsOptional()
    categoria?: Categoria;

    @IsBoolean()
    @IsOptional()
    disponibilidad?: boolean;

    @IsNumber()
    @IsOptional()
    id_biblioteca?: number;
}