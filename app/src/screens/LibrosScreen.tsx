import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, Modal, TextInput } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LibroCard } from '../components/LibroCard';
import { useBibliotecaApi } from '../hooks/useBibliotecaApi';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';
import { Libro, Categoria } from '../interfaces/bibliotecainterfaces';

type RootStackParamList = {
    CrearLibro: { idBiblioteca: number; libro?: Libro };
    BibliotecasScreen: undefined;
};

type LibrosScreenRouteProp = RouteProp<{ LibrosScreen: { idBiblioteca: number } }, 'LibrosScreen'>;

export const LibrosScreen = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const route = useRoute<LibrosScreenRouteProp>();
    const { getLibrosByBiblioteca, getLibrosPorCategoria, getLibrosPorAutor } = useBibliotecaApi();
    
    const [libros, setLibros] = useState<Libro[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [searchType, setSearchType] = useState<'autor' | 'categoria'>('autor');
    const [searchValue, setSearchValue] = useState('');
    const [selectedCategoria, setSelectedCategoria] = useState<Categoria>(Categoria.CLASICO);
    const [message, setMessage] = useState<string | null>(null);

    const loadData = async () => {
        try {
            const data = await getLibrosByBiblioteca(route.params.idBiblioteca);
            setLibros(data.data || []);
            setMessage(null);
        } catch (error) {
            setMessage('No se pudieron cargar los libros');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadData(); }, []);

    const onRefresh = async () => { setRefreshing(true); await loadData(); setRefreshing(false); };

    const handleSearch = async () => {
        setMessage(null);
        const perform = async () => {
            const data = searchType === 'autor'
                ? await getLibrosPorAutor(searchValue, route.params.idBiblioteca)
                : await getLibrosPorCategoria(selectedCategoria, route.params.idBiblioteca);
            setLibros(data.libros || []);
        };
        (searchType === 'autor' && !searchValue.trim()) ? setMessage('Por favor ingrese un autor') : perform().catch(() => setMessage('No se pudieron buscar los libros')).finally(() => setModalVisible(false));
    };

    return (
        <View style={bibliotecaTheme.container}>
            {loading ? (
                <View style={[bibliotecaTheme.container, bibliotecaTheme.loadingContainer]}>
                    <ActivityIndicator size="large" color="#5D3C18" />
                    <Text style={{ color: '#5D3C18', marginTop: 10 }}>
                        Cargando libro</Text>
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
                                Libros
                                </Text>
                            <TouchableOpacity style={bibliotecaTheme.button} onPress={() => navigation.navigate('CrearLibro', { idBiblioteca: route.params.idBiblioteca })}>
                                <Text style={bibliotecaTheme.buttonText}>
                                    Nuevo
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={bibliotecaTheme.counterContainer}>
                            <Text style={bibliotecaTheme.counterText}>
                                Total: {libros.length} | Disponibles: {libros.filter(l => l.disponibilidad).length}
                                </Text>
                        </View>

                        <View style={{ flexDirection: 'row', marginTop: 10 }}>
                            <TouchableOpacity style={[bibliotecaTheme.button, { marginRight: 5, flex: 1 }]} 
                                onPress={() => { setSearchType('autor'); setModalVisible(true); }}>
                                <Text style={bibliotecaTheme.buttonText}>
                                    Por autor
                                    </Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[bibliotecaTheme.button, { marginLeft: 5, flex: 1 }]} 
                                onPress={() => { setSearchType('categoria'); setModalVisible(true); }}>
                                <Text style={bibliotecaTheme.buttonText}>
                                    Por categoria</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {libros.length === 0 ? (
                        <View style={bibliotecaTheme.emptyContainer}>
                        </View>
                    ) : (
                        <FlatList
                            data={libros}
                            keyExtractor={(item) => item.id_libro.toString()}
                            renderItem={({ item }) => (
                                <LibroCard
                                    libro={item}
                                    onEdit={() => navigation.navigate('CrearLibro', { idBiblioteca: route.params.idBiblioteca, libro: item })}
                                    onDelete={() => setMessage('Eliminar libro no implementado (confirmación removida)')}
                                />
                            )}
                            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#5D3C18']} tintColor="#5D3C18" />}
                            contentContainerStyle={bibliotecaTheme.listContainer}
                        />
                    )}

                    <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                        <View style={bibliotecaTheme.overlay}>
                            <View style={bibliotecaTheme.modalContainer}>
                                <Text style={bibliotecaTheme.headerTitle}>
                                    {searchType === 'autor' ? 'Buscar por autor' : ' Buscar por categoria'}
                                </Text>
                                {searchType === 'autor' ? (
                                    <TextInput style={bibliotecaTheme.input} placeholder="Ingrese el nombre del autor" value={searchValue} onChangeText={setSearchValue} />
                                ) : (
                                    <View style={bibliotecaTheme.pickerContainer}>
                                        {Object.values(Categoria).map((cat) => (
                                            //linea de cateforia
                                            <TouchableOpacity key={cat} style={[{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#A66B2B' }, selectedCategoria === cat && { backgroundColor: '#DEAF7D' }]} onPress={() => setSelectedCategoria(cat)}>
                                                <Text style={bibliotecaTheme.cardText}>
                                                    {cat}
                                                </Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                )}

                                <View style={{ flexDirection: 'row', marginTop: 20 }}>
                                    <TouchableOpacity style={[bibliotecaTheme.button, { flex: 1, marginRight: 10 }]} onPress={handleSearch}>
                                        <Text style={bibliotecaTheme.buttonText}>
                                        Buscar
                                        </Text>
                                    </TouchableOpacity>
                                    //este selecciona la categoria
                                    <TouchableOpacity style={[bibliotecaTheme.button, { flex: 1, backgroundColor: '#5D3C18', marginLeft: 10 }]} onPress={() => { loadData(); setSearchValue(''); setSelectedCategoria(Categoria.CLASICO); setModalVisible(false); }}>
                                        <Text style={bibliotecaTheme.buttonText}>
                                            Mostrar todos
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                <TouchableOpacity style={[bibliotecaTheme.button, { backgroundColor: '#8B0000', marginTop: 10 }]} onPress={() => setModalVisible(false)}>
                                    <Text style={bibliotecaTheme.buttonText}>
                                        Cerrar
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Modal>
                </>
            )}
            {message ? <View style={{ padding: 8 }}><Text style={{ color: message.includes('No') ? '#b00020' : '#00695c' }}>{message}</Text></View> : null}
        </View>
    );
};