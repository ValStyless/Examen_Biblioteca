export enum Categoria {
    FANTASIA = "FANTASIA",
    ACCION = "ACCION",
    CLASICO = "CLASICO",
    CIENCIA = "CIENCIA",
    HISTORIA = "HISTORIA",
    ROMANCE = "ROMANCE"
}

export enum Estatus {
    ACTIVO = "ACTIVO",
    DEVUELTO = "DEVUELTO",
    VENCIDO = "VENCIDO"
}

export interface Biblioteca {
    id_biblioteca: number;
    nombre: string;
    direccion: string;
    telefono: string;
    responsable: string;
    latitud?: number;
    longitud?: number;
    libros?: Libro[];
    prestamos?: Prestamo[];
}

export interface CreateBiblioteca {
    nombre: string;
    direccion: string;
    telefono: string;
    responsable: string;
    latitud?: number;
    longitud?: number;
}

export interface UpdateBiblioteca {
    nombre?: string;
    direccion?: string;
    telefono?: string;
    responsable?: string;
    latitud?: number;
    longitud?: number;
}

export interface Libro {
    id_libro: number;
    id_biblioteca: number;
    titulo: string;
    autor: string;
    fecha_publicacion: string;
    categoria: Categoria;
    disponibilidad: boolean;
    biblioteca?: Biblioteca;
}

export interface CreateLibro {
    titulo: string;
    autor: string;
    fecha_publicacion: string;
    categoria: Categoria;
    disponibilidad?: boolean;
    id_biblioteca: number;
}

export interface UpdateLibro {
    titulo?: string;
    autor?: string;
    fecha_publicacion?: string;
    categoria?: Categoria;
    disponibilidad?: boolean;
    id_biblioteca?: number;
}

export interface Prestamo {
    id_prestamo: number;
    id_libro: number;
    id_biblioteca: number;
    usuario: string;
    fecha_prestamo: string;
    fecha_limite: string;
    fecha_devolucion?: string;
    estatus: Estatus;
    libro?: Libro;
    biblioteca?: Biblioteca;
}

export interface CreatePrestamo {
    usuario: string;
    fecha_prestamo: string;
    fecha_limite: string;
    fecha_devolucion?: string;
    estatus?: Estatus;
    id_libro: number;
    id_biblioteca: number;
}

export interface UpdatePrestamo {
    usuario?: string;
    fecha_prestamo?: string;
    fecha_limite?: string;
    fecha_devolucion?: string;
    estatus?: Estatus;
    id_libro?: number;
    id_biblioteca?: number;
}

export interface ApiResponse<T> {
    data: T[];
    total: number;
    totalPages: number;
    page: number;
    limit: number;
    prev?: string;
    next?: string;
}