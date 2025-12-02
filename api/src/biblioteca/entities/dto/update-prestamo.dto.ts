import { 
    IsString, IsDateString, IsEnum, IsNumber, 
    IsOptional,
    MaxLength,
    MinLength
} from 'class-validator';
import { Estatus } from './../../enum/estatus.enum';

export class UpdatePrestamoDto {
    @IsString()
    @MinLength(3)
    @MaxLength(255)
    @IsOptional()
    usuario?: string;

    @IsDateString()
    @IsOptional()
    fecha_prestamo?: string;

    @IsDateString()
    @IsOptional()
    fecha_limite?: string;

    @IsDateString()
    @IsOptional()
    fecha_devolucion?: string;

    @IsEnum(Estatus)
    @IsOptional()
    estatus?: Estatus;

    @IsNumber()
    @IsOptional()
    id_libro?: number;
}