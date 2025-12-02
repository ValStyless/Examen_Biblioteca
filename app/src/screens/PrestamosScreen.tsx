import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrestamoCard } from '../components/PrestamoCard';
import { useBibliotecaApi } from '../hooks/useBibliotecaApi';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';
import { Prestamo } from '../interfaces/bibliotecainterfaces';

type RootStackParamList = {
    CrearPrestamo: { idBiblioteca: number; prestamo?: Prestamo };
    BibliotecasScreen: undefined;
};

type PrestamosScreenRouteProp = RouteProp<{ PrestamosScreen: { idBiblioteca: number } }, 'PrestamosScreen'>;

export const PrestamosScreen = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const route = useRoute<PrestamosScreenRouteProp>();
    const { getPrestamosByBiblioteca, getPrestamosActivos, getPrestamosVencidos } = useBibliotecaApi();
    
    const [prestamos, setPrestamos] = useState<Prestamo[]>([]);
    const [filter, setFilter] = useState<'todos' | 'activos' | 'vencidos'>('todos');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const loadData = async () => {
        try {
            const data = filter === 'activos'
                ? await getPrestamosActivos(route.params.idBiblioteca)
                : filter === 'vencidos'
                    ? await getPrestamosVencidos(route.params.idBiblioteca)
                    : await getPrestamosByBiblioteca(route.params.idBiblioteca);
            const items = (data as any).prestamos || (data as any).data || [];
            setPrestamos(items);
            setMessage(null);
        } catch (error) {
            setMessage('No se pudieron cargar los prestamos');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadData(); }, [filter]);

    const onRefresh = async () => { setRefreshing(true); await loadData(); setRefreshing(false); };

    return (
        <View style={bibliotecaTheme.container}>
            {loading ? (
                <View style={[bibliotecaTheme.container, bibliotecaTheme.loadingContainer]}>
                    <ActivityIndicator size="large" color="#5D3C18" />
                    <Text style={{ color: '#5D3C18', marginTop: 10 }}>Cargando prestamo</Text>
                </View>
            ) : (
                <>
                    <View style={bibliotecaTheme.header}>
                        <View style={bibliotecaTheme.headerRow}>
                            <TouchableOpacity style={[bibliotecaTheme.button, { paddingHorizontal: 10 }]} onPress={() => navigation.navigate('BibliotecasScreen')}>
                                <Text style={bibliotecaTheme.buttonText}>
                                    Volver
                                    </Text>
                            </TouchableOpacity>
                            <Text style={bibliotecaTheme.headerTitle}>
                                Prestamos</Text>
                            <TouchableOpacity style={bibliotecaTheme.button} onPress={() => navigation.navigate('CrearPrestamo', { idBiblioteca: route.params.idBiblioteca })}>
                                <Text style={bibliotecaTheme.buttonText}>
                                    Nuevo
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={{ flexDirection: 'row', marginTop: 10 }}>
                            <TouchableOpacity style={[bibliotecaTheme.button, filter === 'todos' && { backgroundColor: '#5D3C18' }, 
                                { marginRight: 5, flex: 1 }]} 
                                    onPress={() => setFilter('todos')}>
                                        <Text style={bibliotecaTheme.buttonText}>
                                            Todos</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[bibliotecaTheme.button, filter === 'activos' && { backgroundColor: '#5D3C18' }, 
                                { marginHorizontal: 5, flex: 1 }]} onPress={() => setFilter('activos')}>
                                    <Text style={bibliotecaTheme.buttonText}>
                                        Activos
                                        </Text></TouchableOpacity>
                            <TouchableOpacity style={[bibliotecaTheme.button, filter === 'vencidos' && { backgroundColor: '#5D3C18' },
                                { marginLeft: 5, flex: 1 }]} onPress={() => setFilter('vencidos')}>
                                    <Text style={bibliotecaTheme.buttonText}>
                                        Vencidos</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {prestamos.length === 0 ? (
                        <View style={bibliotecaTheme.emptyContainer}>
                            <Text style={bibliotecaTheme.emptyText}>
                                {filter === 'todos' ? 'No hay prestamos registrados' : filter === 'activos' ? 'No hay prestamos activos' : 'No hay prestamos vencidos'}
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={prestamos}
                            keyExtractor={(item) => item.id_prestamo.toString()}
                            renderItem={({ item }) => (
                                <PrestamoCard
                                    prestamo={item}
                                    onEdit={() => navigation.navigate('CrearPrestamo', { idBiblioteca: route.params.idBiblioteca, prestamo: item })}
                                    onDelete={() => setMessage('Eliminar prestamo no implementado (confirmación removida)')}
                                />
                            )}
                            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#5D3C18']} tintColor="#5D3C18" />}
                            contentContainerStyle={bibliotecaTheme.listContainer}
                        />
                    )}
                </>
            )}
            {message ? <View style={{ padding: 8 }}><Text style={{ color: message.includes('No') ? '#b00020' : '#00695c' }}>{message}</Text></View> : null}
        </View>
    );
};