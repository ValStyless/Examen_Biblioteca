import { 
    IsString, IsDateString, IsEnum, IsNumber, IsOptional,
    MaxLength,
    MinLength
} from 'class-validator';
import { Estatus } from './../../enum/estatus.enum';

export class CreatePrestamoDto {
    @IsString()
    @MinLength(3)
    @MaxLength(255)
    usuario: string;

    @IsDateString()
    fecha_prestamo: string;

    @IsDateString()
    fecha_limite: string;

    @IsDateString()
    @IsOptional()
    fecha_devolucion?: string;

    @IsEnum(Estatus)
    @IsOptional()
    estatus?: Estatus;

    @IsNumber()
    id_libro: number;
}