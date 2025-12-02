import { IsString,MaxLength,
    MinLength,
    IsOptional,
    IsPhoneNumber,
    IsNumber
} from "class-validator";

export class CreateBibliotecaDto {
    @IsString()
    @MinLength(3)
    @MaxLength(255)
    nombre: string;

    @IsString()
    @MinLength(5)
    @MaxLength(500)
    direccion: string;

    @IsPhoneNumber(null)
    telefono: string;

    @IsString()
    @MinLength(3)
    @MaxLength(255)
    responsable: string;

    @IsNumber()
    @IsOptional()
    latitud?: number;

    @IsNumber()
    @IsOptional()
    longitud?: number;
}