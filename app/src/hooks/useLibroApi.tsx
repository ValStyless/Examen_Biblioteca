import { useState, useCallback } from 'react';
import { bibliotecaApi } from '../api/bibliotecaApi';
import { Libro,CreateLibro,UpdateLibro} from '../interfaces/bibliotecainterfaces';

export const useLibroApi = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getLibroById = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<Libro>(`/biblioteca/libros/${id}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar libro');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createLibro = useCallback(async (data: CreateLibro) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.post<Libro>('/biblioteca/libros', data);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al crear libro');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updateLibro = useCallback(async (id: number, data: UpdateLibro) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.patch<Libro>(`/biblioteca/libros/${id}`, data);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al actualizar libro');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteLibro = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.delete(`/biblioteca/libros/${id}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al eliminar libro');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {isLoading, error, getLibroById, createLibro,updateLibro,deleteLibro};
};