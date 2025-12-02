import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Libro } from "./libro.entity";
import { Biblioteca } from "./biblioteca.entity";
import { Estatus } from "./../enum/estatus.enum";

@Entity("Prestamo")
export class Prestamo {
    @PrimaryGeneratedColumn({ name: "id_prestamo" })
    id_prestamo: number;

    @Column({ name: "id_libro" })
    id_libro: number;

    @Column({ name: "id_biblioteca" })
    id_biblioteca: number;
    @ManyToOne(() => Libro, (libro) => libro.prestamos)
    @JoinColumn({ name: "id_libro" })
    libro: Libro;

    @ManyToOne(() => Biblioteca, (biblioteca) => biblioteca.prestamos)
    @JoinColumn({ name: "id_biblioteca" })
    biblioteca: Biblioteca;

    @Column()
    usuario: string;

    @Column({ type: "date" })
    fecha_prestamo: Date;

    @Column({ type: "date" })
    fecha_limite: Date;

    @Column({ type: "date", nullable: true })
    fecha_devolucion: Date;

    @Column({
        type: "enum",
        enum: Estatus,
        default: Estatus.ACTIVO
    })
    estatus: Estatus;
}