import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { BibliotecaCard } from '../components/BibliotecaCard';
import { useBibliotecaApi } from '../hooks/useBibliotecaApi';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';
import { Biblioteca } from '../interfaces/bibliotecainterfaces';

export type RootStackParamList = {
    BibliotecasScreen: undefined;
    CrearBiblioteca: { biblioteca?: Biblioteca } | undefined;
    LibrosScreen: { idBiblioteca: number };
    PrestamosScreen: { idBiblioteca: number };
    CrearLibro: { idBiblioteca: number; libro?: any } | undefined;
    CrearPrestamo: { idBiblioteca: number; prestamo?: any } | undefined;
};

export const BibliotecasScreen = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const { getBibliotecas, deleteBiblioteca, isLoading } = useBibliotecaApi();
    const [bibliotecas, setBibliotecas] = useState<Biblioteca[]>([]);
    const [refreshing, setRefreshing] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [message, setMessage] = useState<string | null>(null);

    const loadBibliotecas = async (pageNum: number = 1, refresh: boolean = false) => {
        try {
            const response = await getBibliotecas(pageNum, 10);
            refresh ? setBibliotecas(response.data) : setBibliotecas(prev => [...prev, ...response.data]);
            setHasMore(response.data.length > 0 && pageNum < response.totalPages);
            setMessage(null);
        } catch (error) {
            console.error('Error cargando bibliotecas', error);
            setMessage('No se pudieron cargar las bibliotecas');
        }
    };

    useEffect(() => { loadBibliotecas(1, true); }, []);

    const onRefresh = async () => { setRefreshing(true); setPage(1); await loadBibliotecas(1, true); setRefreshing(false); };
    const loadMore = async () => { (!isLoading && hasMore) && (await (async () => { const next = page + 1; setPage(next); await loadBibliotecas(next); })()); };

    return (
        <View style={bibliotecaTheme.container}>
            {(isLoading && bibliotecas.length === 0) ? (
                <View style={[bibliotecaTheme.container, bibliotecaTheme.loadingContainer]}>
                    <ActivityIndicator size="large" color="#5D3C18" />
                    <Text style={{ color: '#5D3C18', marginTop: 10 }}>
                        Cargando bibliotecas
                    </Text>
                </View>
            ) : (
                <>
                    <View style={bibliotecaTheme.header}>
                        <Text style={bibliotecaTheme.headerTitle}>
                            Bibliotecas
                        </Text>
                        <TouchableOpacity 
                            style={bibliotecaTheme.button}
                            onPress={() => navigation.navigate('CrearBiblioteca')}
                        >
                            <Text style={bibliotecaTheme.buttonText}>
                                Crear biblioteca
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {message ? (
                        <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
                            <Text style={{ color: message.includes('No') ? '#b00020' : '#00695c' }}>{message}</Text>
                        </View>
                    ) : null}

                    {bibliotecas.length === 0 ? (
                        <View style={bibliotecaTheme.emptyContainer}>
                            <Text style={bibliotecaTheme.emptyText}>
                                No hay bibliotecas registradas</Text>
                            <TouchableOpacity 
                                style={[bibliotecaTheme.button, { marginTop: 20 }]}
                                onPress={() => navigation.navigate('CrearBiblioteca')}
                            >
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <FlatList
                            data={bibliotecas}
                            keyExtractor={(item) => item.id_biblioteca.toString()}
                            renderItem={({ item }) => (
                                <BibliotecaCard
                                    biblioteca={item}
                                    onEdit={() => navigation.navigate('CrearBiblioteca', { biblioteca: item })}
                                    onDelete={async () => {
                                        setMessage(null);
                                        try {
                                            await deleteBiblioteca(item.id_biblioteca);
                                            setBibliotecas(prev => prev.filter(b => b.id_biblioteca !== item.id_biblioteca));
                                            setMessage(`Biblioteca "${item.nombre}" eliminada correctamente`);
                                        } catch (error) {
                                            console.error('Error eliminando biblioteca', error);
                                            setMessage('No se pudo eliminar la biblioteca');
                                        }
                                    }}
                                    onViewLibros={() => navigation.navigate('LibrosScreen', { idBiblioteca: item.id_biblioteca })}
                                    onViewPrestamos={() => navigation.navigate('PrestamosScreen', { idBiblioteca: item.id_biblioteca })}
                                />
                            )}
                            refreshControl={
                                <RefreshControl
                                    refreshing={refreshing}
                                    onRefresh={onRefresh}
                                    colors={['#5D3C18']}
                                    tintColor="#5D3C18"
                                />
                            }
                            onEndReached={loadMore}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={
                                hasMore ? (
                                    <ActivityIndicator 
                                        size="small" 
                                        color="#5D3C18" 
                                        style={{ marginVertical: 20 }}
                                    />
                                ) : null
                            }
                            contentContainerStyle={bibliotecaTheme.listContainer}
                        />
                    )}
                </>
            )}
        </View>
    );
};