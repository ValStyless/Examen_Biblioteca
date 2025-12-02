import { 
    IsString,
    MaxLength, MinLength,
    IsOptional, IsPhoneNumber, IsNumber
} from "class-validator";

export class UpdateBibliotecaDto {
    @IsString()
    @MinLength(3)
    @MaxLength(255)
    @IsOptional()
    nombre?: string;

    @IsString()
    @MinLength(5)
    @MaxLength(500)
    @IsOptional()
    direccion?: string;

    @IsPhoneNumber(null)
    @IsOptional()
    telefono?: string;

    @IsString()
    @MinLength(3)
    @MaxLength(255)
    @IsOptional()
    responsable?: string;

    @IsNumber()
    @IsOptional()
    latitud?: number;

    @IsNumber()
    @IsOptional()
    longitud?: number;
}