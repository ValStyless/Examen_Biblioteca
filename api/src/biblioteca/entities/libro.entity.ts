import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { Biblioteca } from "./biblioteca.entity";
import { Prestamo } from "./prestamo.entity";
import { Categoria } from "./../enum/categoria.enum";

@Entity('Libro')
export class Libro {
    @PrimaryGeneratedColumn({ name: "id_libro" })
    id_libro: number;

    @Column({ name: "id_biblioteca" }) 
    id_biblioteca: number;
    @ManyToOne(() => Biblioteca, (biblioteca) => biblioteca.libros)
    @JoinColumn({ name: "id_biblioteca" })
    biblioteca: Biblioteca;

    @OneToMany(() => Prestamo, (prestamo) => prestamo.libro)
    prestamos: Prestamo[];
    @Column() 
    titulo: string;

    @Column()
    autor: string;

    @Column({ type: "date" })
    fecha_publicacion: Date;

    @Column({
        type: "enum",
        enum: Categoria,
        default: Categoria.CLASICO
    })
    categoria: Categoria;

    @Column({ default: true })
    disponibilidad: boolean;
}