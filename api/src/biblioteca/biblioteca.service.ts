import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Biblioteca } from './entities/biblioteca.entity';
import { Libro } from './entities/libro.entity';
import { Prestamo } from './entities/prestamo.entity';
import { CreateBibliotecaDto } from './../biblioteca/entities/dto/create-biblioteca.dto';
import { UpdateBibliotecaDto } from './../biblioteca/entities/dto/update-biblioteca.dto';
import { CreateLibroDto } from './../biblioteca/entities/dto/create-libro.dto';
import { CreatePrestamoDto } from './../biblioteca/entities/dto/create-prestamo.dto';
import { UpdateLibroDto } from './../biblioteca/entities/dto/update-libro.dto';
import { UpdatePrestamoDto } from './../biblioteca/entities/dto/update-prestamo.dto';
import { Estatus } from './enum/estatus.enum';

@Injectable()
export class BibliotecaService {
    constructor(
        @InjectRepository(Biblioteca, "conexion-postgres")
        private readonly repoBiblioteca: Repository<Biblioteca>,
        @InjectRepository(Libro, "conexion-postgres")
        private readonly repoLibro: Repository<Libro>,
        @InjectRepository(Prestamo, "conexion-postgres")
        private readonly repoPrestamo: Repository<Prestamo>,
    ) {}

    async createBiblioteca(data: CreateBibliotecaDto) {
        const register = this.repoBiblioteca.create(data);
        return await this.repoBiblioteca.save(register);
    }

    async findAllBibliotecas(page: number = 1, limit: number = 10, baseUrl: string) {
        const [data, total] = await this.repoBiblioteca
            .createQueryBuilder("b")
            .skip((page - 1) * limit)
            .take(limit)
            .orderBy("b.id_biblioteca", "ASC")
            .getManyAndCount();

        for (const biblioteca of data) {
            biblioteca.libros = await this.repoLibro
                .createQueryBuilder("l")
                .where("l.id_biblioteca = :id", { id: biblioteca.id_biblioteca })
                .orderBy("l.id_libro", "DESC")
                .limit(5)
                .getMany();

            biblioteca.prestamos = await this.repoPrestamo
                .createQueryBuilder("p")
                .leftJoin("p.libro", "libro")
                .where("libro.id_biblioteca = :id", { id: biblioteca.id_biblioteca })
                .orderBy("p.fecha_prestamo", "DESC")
                .limit(5)
                .getMany();
        }

        const totalPages = Math.ceil(total / limit);

        const next = (page < totalPages)
            ? `${baseUrl}?page=${Number(page) + 1}&limit=${limit}`
            : null;

        const prev = (page > 1)
            ? `${baseUrl}?page=${Number(page) - 1}&limit=${limit}`
            : null;

        return {
            total,
            totalPages,
            prev,
            next,
            page,
            limit,
            data,
        };
    }

    async findOneBiblioteca(id_biblioteca: number) {
        const biblioteca = await this.repoBiblioteca.findOne({
            where: { id_biblioteca },
            relations: ["libros", "prestamos"]
        });
        if (!biblioteca) throw new NotFoundException("Biblioteca no encontrada");
        return biblioteca;
    }

    async updateBiblioteca(id_biblioteca: number, data: UpdateBibliotecaDto) {
        return await this.repoBiblioteca.update(id_biblioteca, data);
    }

    async removeBiblioteca(id_biblioteca: number) {
        return await this.repoBiblioteca.delete(id_biblioteca);
    }

    async createLibro(data: CreateLibroDto) {
        const biblioteca = await this.findOneBiblioteca(data.id_biblioteca);
        delete data.id_biblioteca;

        const register = this.repoLibro.create({
            biblioteca,
            ...data
        });

        return await this.repoLibro.save(register);
    }

    async findAllLibros(page: number = 1, limit: number = 10, baseUrl: string) {
        const [data, total] = await this.repoLibro
            .createQueryBuilder("l")
            .leftJoinAndSelect("l.biblioteca", "biblioteca")
            .skip((page - 1) * limit)
            .take(limit)
            .orderBy("l.id_libro", "ASC")
            .getManyAndCount();

        const totalPages = Math.ceil(total / limit);

        const next = (page < totalPages)
            ? `${baseUrl}?page=${Number(page) + 1}&limit=${limit}`
            : null;

        const prev = (page > 1)
            ? `${baseUrl}?page=${Number(page) - 1}&limit=${limit}`
            : null;

        return {
            total,
            totalPages,
            prev,
            next,
            page,
            limit,
            data,
        };
    }

    async findOneLibro(id_libro: number) {
        const libro = await this.repoLibro.findOne({
            where: { id_libro },
            relations: ["biblioteca", "prestamos"]
        });
        if (!libro) throw new NotFoundException("Libro no encontrado");
        return libro;
    }

    async updateLibro(id_libro: number, data: UpdateLibroDto) {
        return await this.repoLibro.update(id_libro, data);
    }

    async removeLibro(id_libro: number) {
        return await this.repoLibro.delete(id_libro);
    }

    async createPrestamo(data: CreatePrestamoDto) {
        const libro = await this.findOneLibro(data.id_libro);
        const biblioteca = await this.findOneBiblioteca(libro.id_biblioteca);
        
        delete data.id_libro;
        
        const register = this.repoPrestamo.create({
            libro,
            biblioteca,
            ...data
        });

        return await this.repoPrestamo.save(register);
    }

    async findAllPrestamos(page: number = 1, limit: number = 10, baseUrl: string) {
        const [data, total] = await this.repoPrestamo
            .createQueryBuilder("p")
            .leftJoinAndSelect("p.libro", "libro")
            .leftJoinAndSelect("libro.biblioteca", "biblioteca")
            .skip((page - 1) * limit)
            .take(limit)
            .orderBy("p.id_prestamo", "ASC")
            .getManyAndCount();

        const totalPages = Math.ceil(total / limit);

        const next = (page < totalPages)
            ? `${baseUrl}?page=${Number(page) + 1}&limit=${limit}`
            : null;

        const prev = (page > 1)
            ? `${baseUrl}?page=${Number(page) - 1}&limit=${limit}`
            : null;

        return {
            total,
            totalPages,
            prev,
            next,
            page,
            limit,
            data,
        };
    }

    async findOnePrestamo(id_prestamo: number) {
        const prestamo = await this.repoPrestamo.findOne({
            where: { id_prestamo },
            relations: ["libro", "libro.biblioteca"]
        });
        if (!prestamo) throw new NotFoundException("Préstamo no encontrado");
        return prestamo;
    }

    async updatePrestamo(id_prestamo: number, data: UpdatePrestamoDto) {
        return await this.repoPrestamo.update(id_prestamo, data);
    }

    async removePrestamo(id_prestamo: number) {
        return await this.repoPrestamo.delete(id_prestamo);
    }

    async getLibrosDisponibles() {
        const [libros, total] = await this.repoLibro.findAndCount({
            where: { disponibilidad: true }
        });
        return { total, libros };
    }

    async countLibrosDisponibles(): Promise<number> {
        return await this.repoLibro.count({
            where: { disponibilidad: true }
        });
    }

    async getLibrosPorCategoria(categoria: string) {
        const [libros, total] = await this.repoLibro.findAndCount({
            where: { 
                categoria: categoria as any,
                disponibilidad: true 
            }
        });
        return { total, libros };
    }

    async getLibrosAntiguos(anio: number) {
        const fechaLimite = new Date(anio, 0, 1);
        const [libros, total] = await this.repoLibro.findAndCount({
            where: {
                fecha_publicacion: LessThan(fechaLimite)
            }
        });
        return { total, libros };
    }

    async getPrestamosActivos() {
        const [prestamos, total] = await this.repoPrestamo.findAndCount({
            where: { estatus: Estatus.ACTIVO },
            relations: ["libro"]
        });
        return { total, prestamos };
    }

    async getPrestamosVencidos() {
        const [prestamos, total] = await this.repoPrestamo.findAndCount({
            where: { estatus: Estatus.VENCIDO },
            relations: ["libro"]
        });
        return { total, prestamos };
    }

    async getLibrosPorAutor(autor: string) {
        const [libros, total] = await this.repoLibro.findAndCount({
            where: { autor }
        });
        return { total, libros };
    }

    async getLibrosConPrestamos() {
        const [libros, total] = await this.repoLibro
            .createQueryBuilder("libro")
            .leftJoinAndSelect("libro.prestamos", "prestamo")
            .orderBy("libro.id_libro", "ASC")
            .addOrderBy("prestamo.fecha_prestamo", "DESC")
            .getManyAndCount();

        return { total, libros };
    }
}