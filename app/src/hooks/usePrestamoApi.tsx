import { useState, useCallback } from 'react';
import { bibliotecaApi } from '../api/bibliotecaApi';
import { Prestamo,CreatePrestamo,UpdatePrestamo,Estatus} from '../interfaces/bibliotecainterfaces';

export const usePrestamoApi = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getPrestamoById = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.get<Prestamo>(`/biblioteca/prestamos/${id}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al cargar prestamo');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createPrestamo = useCallback(async (data: CreatePrestamo) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.post<Prestamo>('/biblioteca/prestamos', data);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al crear prestamo');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updatePrestamo = useCallback(async (id: number, data: UpdatePrestamo) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.patch<Prestamo>(`/biblioteca/prestamos/${id}`, data);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al actualizar prestamo');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deletePrestamo = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.delete(`/biblioteca/prestamos/${id}`);
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al eliminar prestamo');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updateEstatusPrestamo = useCallback(async (id: number, estatus: Estatus) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await bibliotecaApi.patch<Prestamo>(`/biblioteca/prestamos/${id}`, { estatus });
            return response.data;
        } catch (err: any) {
            setError(err.response?.data?.message || 'error al actualizar estatus');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        isLoading, error, getPrestamoById,createPrestamo,updatePrestamo,
        deletePrestamo,updateEstatusPrestamo
    };
};