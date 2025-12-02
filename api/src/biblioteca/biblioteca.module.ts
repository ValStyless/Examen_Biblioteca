import { Module } from '@nestjs/common';
import { BibliotecaService } from './biblioteca.service';
import { BibliotecaController } from './biblioteca.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Biblioteca } from './entities/biblioteca.entity';
import { Libro } from './entities/libro.entity';
import { Prestamo } from './entities/prestamo.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Biblioteca,
            Libro,
            Prestamo
        ], "conexion-postgres")
    ],
    controllers: [BibliotecaController],
    providers: [BibliotecaService],
})
export class BibliotecaModule {}