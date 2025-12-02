import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe,DefaultValuePipe } from '@nestjs/common';
import { BibliotecaService } from './biblioteca.service';
import { CreateBibliotecaDto } from './../biblioteca/entities/dto/create-biblioteca.dto';
import { UpdateBibliotecaDto } from './../biblioteca/entities/dto/update-biblioteca.dto';
import { CreateLibroDto } from './../biblioteca/entities/dto/create-libro.dto';
import { UpdateLibroDto } from './../biblioteca/entities/dto/update-libro.dto';
import { CreatePrestamoDto } from './../biblioteca/entities/dto//create-prestamo.dto';
import { UpdatePrestamoDto } from './../biblioteca/entities/dto/update-prestamo.dto';

@Controller('biblioteca')
export class BibliotecaController {
    constructor(private readonly bibliotecaService: BibliotecaService) {}

    @Post()
    createBiblioteca(@Body() createBibliotecaDto: CreateBibliotecaDto) {
        return this.bibliotecaService.createBiblioteca(createBibliotecaDto);
    }

    @Get()
    findAllBibliotecas(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
        @Query('baseUrl') baseUrl: string = ''
    ) {
        return this.bibliotecaService.findAllBibliotecas(page, limit, baseUrl);
    }

    @Get(':id')
    findOneBiblioteca(@Param('id', ParseIntPipe) id: number) {
        return this.bibliotecaService.findOneBiblioteca(id);
    }

    @Patch(':id')
    updateBiblioteca(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateBibliotecaDto: UpdateBibliotecaDto
    ) {
        return this.bibliotecaService.updateBiblioteca(id, updateBibliotecaDto);
    }

    @Delete(':id')
    removeBiblioteca(@Param('id', ParseIntPipe) id: number) {
        return this.bibliotecaService.removeBiblioteca(id);
    }

    @Get('libros/listado')
    findAllLibros(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
        @Query('baseUrl') baseUrl: string = ''
    ) {
        return this.bibliotecaService.findAllLibros(page, limit, baseUrl);
    }

    @Post('libros')
    createLibro(@Body() createLibroDto: CreateLibroDto) {
        return this.bibliotecaService.createLibro(createLibroDto);
    }

    @Delete('libros/:id')
    removeLibro(@Param('id', ParseIntPipe) id: number) {
        return this.bibliotecaService.removeLibro(id);
    }

    @Get('libros/:id')
    findOneLibro(@Param('id', ParseIntPipe) id: number) {
        return this.bibliotecaService.findOneLibro(id);
    }

    @Patch('libros/:id')
    updateLibro(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateLibroDto: UpdateLibroDto
    ) {
        return this.bibliotecaService.updateLibro(id, updateLibroDto);
    }

    @Post('prestamos')
    createPrestamo(@Body() createPrestamoDto: CreatePrestamoDto) {
        return this.bibliotecaService.createPrestamo(createPrestamoDto);
    }

    @Get('prestamos/:id')
    findOnePrestamo(@Param('id', ParseIntPipe) id: number) {
        return this.bibliotecaService.findOnePrestamo(id);
    }

    @Get('prestamos/listado')
    findAllPrestamos(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
        @Query('baseUrl') baseUrl: string = ''
    ) {
        return this.bibliotecaService.findAllPrestamos(page, limit, baseUrl);
    }
    @Patch('prestamos/:id')
    updatePrestamo(
        @Param('id', ParseIntPipe) id: number,
        @Body() updatePrestamoDto: UpdatePrestamoDto
    ) {
        return this.bibliotecaService.updatePrestamo(id, updatePrestamoDto);
    }

    @Delete('prestamos/:id')
    removePrestamo(@Param('id', ParseIntPipe) id: number) {
        return this.bibliotecaService.removePrestamo(id);
    }
    
    @Get('consultas/libros-disponibles/count')
    countLibrosDisponibles() {
        return this.bibliotecaService.countLibrosDisponibles();
    }


    @Get('consultas/libros/categoria/:categoria')
    getLibrosPorCategoria(@Param('categoria') categoria: string) {
        return this.bibliotecaService.getLibrosPorCategoria(categoria);
    }

    @Get('consultas/libros/antiguos/:anio')
    getLibrosAntiguos(@Param('anio', ParseIntPipe) anio: number) {
        return this.bibliotecaService.getLibrosAntiguos(anio);
    }

    @Get('consultas/prestamos/activos')
    getPrestamosActivos() {
        return this.bibliotecaService.getPrestamosActivos();
    }
    @Get('consultas/libros-disponibles')
    getLibrosDisponibles() {
        return this.bibliotecaService.getLibrosDisponibles();
    }
    @Get('consultas/prestamos/vencidos')
    getPrestamosVencidos() {
        return this.bibliotecaService.getPrestamosVencidos();
    }

    @Get('consultas/libros/autor/:autor')
    getLibrosPorAutor(@Param('autor') autor: string) {
        return this.bibliotecaService.getLibrosPorAutor(autor);
    }

    @Get('consultas/libros/con-prestamos')
    getLibrosConPrestamos() {
        return this.bibliotecaService.getLibrosConPrestamos();
    }
}