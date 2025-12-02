import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BibliotecaModule } from './biblioteca/biblioteca.module';
import { Biblioteca } from './biblioteca/entities/biblioteca.entity';
import { Libro } from './biblioteca/entities/libro.entity';
import { Prestamo } from './biblioteca/entities/prestamo.entity';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            name: "conexion-postgres",
            type: "postgres",
            host: "localhost",
            port: 5432,
            username: "postgres",
            password: "12345",
            database: "DatabaseBiblioteca",
            entities:  [ Biblioteca, Libro, Prestamo ],
            synchronize: true,
            autoLoadEntities: true,
        }),
        BibliotecaModule
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
