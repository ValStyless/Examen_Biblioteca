import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Libro } from "./libro.entity";
import { Prestamo } from "./prestamo.entity";

@Entity("Biblioteca")
export class Biblioteca {
    @PrimaryGeneratedColumn({ name: "id_biblioteca" })
    id_biblioteca: number;
    @OneToMany(() => Libro, (libro) => libro.biblioteca)
    libros: Libro[];

    @OneToMany(() => Prestamo, (prestamo) => prestamo.biblioteca)
    prestamos: Prestamo[];
    @Column()
    nombre: string;

    @Column()
    direccion: string;

    @Column()
    telefono: string;

    @Column()
    responsable: string;

    @Column({ type: "decimal", precision: 10, scale: 7, nullable: true })
    latitud: number;

    @Column({ type: "decimal", precision: 10, scale: 7, nullable: true })
    longitud: number;
}