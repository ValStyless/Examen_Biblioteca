import { useState, useCallback } from 'react';
import { bibliotecaApi } from '../api/bibliotecaApi';
import { Biblioteca, CreateBiblioteca, UpdateBiblioteca,ApiResponse,Libro, Prestamo} from '../interfaces/bibliotecainterfaces';

export const useBibliotecaApi = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getBibliotecas = useCallback(async (page: number = 1, limit: number = 20) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<ApiResponse<Biblioteca>>(`/biblioteca?page=${page}&limit=${limit}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar bibliotecas');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getBibliotecaById = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<Biblioteca>(`/biblioteca/${id}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar biblioteca');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createBiblioteca = useCallback(async (data: CreateBiblioteca) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.post<Biblioteca>('/biblioteca', data);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al crear biblioteca');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updateBiblioteca = useCallback(async (id: number, data: UpdateBiblioteca) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.patch<Biblioteca>(`/biblioteca/${id}`, data);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al actualizar biblioteca');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteBiblioteca = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.delete(`/biblioteca/${id}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al eliminar biblioteca');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getLibrosByBiblioteca = useCallback(async (idBiblioteca: number, page: number = 1, limit: number = 20) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<ApiResponse<Libro>>(`/biblioteca/libros/listado?page=${page}&limit=${limit}&id_biblioteca=${idBiblioteca}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar libros');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getPrestamosByBiblioteca = useCallback(async (idBiblioteca: number, page: number = 1, limit: number = 20) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<ApiResponse<Prestamo>>(`/biblioteca/prestamos/listado?page=${page}&limit=${limit}&id_biblioteca=${idBiblioteca}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar prestamos');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getPrestamosActivos = useCallback(async (idBiblioteca?: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<any>(`/biblioteca/consultas/prestamos/activos`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar prestamos activos');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getPrestamosVencidos = useCallback(async (idBiblioteca?: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<any>(`/biblioteca/consultas/prestamos/vencidos`);
            return response.data; 
        } catch (err: any) {
            setError(err.response?.data?.message || 'rror al cargar prestamos vencidos');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getLibrosDisponibles = useCallback(async (idBiblioteca?: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<any>(`/biblioteca/consultas/libros-disponibles`);
            return response.data; 
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar libros disponibles');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getLibrosPorCategoria = useCallback(async (categoria: string, idBiblioteca?: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<any>(`/biblioteca/consultas/libros/categoria/${categoria}?id_biblioteca=${idBiblioteca || ''}`);
            return response.data; 
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar libros por categoría');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getLibrosPorAutor = useCallback(async (autor: string, idBiblioteca?: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<any>(`/biblioteca/consultas/libros/autor/${autor}?id_biblioteca=${idBiblioteca || ''}`);
            return response.data; 
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar libros por autor');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { isLoading, error,getBibliotecas,getBibliotecaById,createBiblioteca,updateBiblioteca,deleteBiblioteca,
        getLibrosByBiblioteca,getPrestamosByBiblioteca,getPrestamosActivos,getPrestamosVencidos,
        getLibrosDisponibles,getLibrosPorCategoria,getLibrosPorAutor
    };
};