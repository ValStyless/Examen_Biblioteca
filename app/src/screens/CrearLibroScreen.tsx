import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useLibroApi } from '../hooks/useLibroApi';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';
import { Libro, Categoria } from '../interfaces/bibliotecainterfaces';

type RootStackParamList = {
    LibrosScreen: { idBiblioteca: number };
    CrearLibro: { idBiblioteca: number; libro?: Libro };
};

type CrearLibroRouteProp = RouteProp<RootStackParamList, 'CrearLibro'>;

export const CrearLibroScreen = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const route = useRoute<CrearLibroRouteProp>();
    const { createLibro, updateLibro, isLoading } = useLibroApi();
    
    const [form, setForm] = useState({
        titulo: '',
        autor: '',
        fecha_publicacion: '',
        categoria: Categoria.CLASICO,
        disponibilidad: true
    });

    const [message, setMessage] = useState<string | null>(null);
    const isEdit = !!route.params?.libro;

    useEffect(() => {
        route.params?.libro && setForm({
            titulo: route.params.libro?.titulo || '',
            autor: route.params.libro?.autor || '',
            fecha_publicacion: route.params.libro?.fecha_publicacion?.split('T')[0] || '',
            categoria: route.params.libro?.categoria || Categoria.CLASICO,
            disponibilidad: route.params.libro?.disponibilidad ?? true
        });
    }, [route.params]);

    return (
        <View style={bibliotecaTheme.container}>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                {message ? (
                    <View style={{ paddingVertical: 8 }}>
                        <Text style={{ color: message.includes('No') ? '#b00020' : '#00695c' }}>{message}</Text>
                    </View>
                ) : null}

                <Text style={bibliotecaTheme.inputLabel}>Titulo *</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Título del libro"
                    value={form.titulo}
                    onChangeText={(text) => setForm(prev => ({ ...prev, titulo: text }))}
                />

                <Text style={bibliotecaTheme.inputLabel}>Autor *</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Nombre del autor"
                    value={form.autor}
                    onChangeText={(text) => setForm(prev => ({ ...prev, autor: text }))}
                />

                <Text style={bibliotecaTheme.inputLabel}>Fecha de publicacion *</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="YYYY-MM-DD"
                    value={form.fecha_publicacion}
                    onChangeText={(text) => setForm(prev => ({ ...prev, fecha_publicacion: text }))}
                />

                <Text style={bibliotecaTheme.inputLabel}>Categoria</Text>
                <View style={bibliotecaTheme.pickerContainer}>
                    {Object.values(Categoria).map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[
                                { padding: 10, borderBottomWidth: 1, borderBottomColor: '#A66B2B' },
                                form.categoria === cat && { backgroundColor: '#DEAF7D' }
                            ]}
                            onPress={() => setForm(prev => ({ ...prev, categoria: cat }))}
                        >
                            <Text style={bibliotecaTheme.cardText}>{cat}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity 
                    style={[bibliotecaTheme.button, { marginTop: 30 }]} 
                    onPress={async () => {
                        setMessage(null);
                        const invalid = !form.titulo.trim() || !form.autor.trim() || !form.fecha_publicacion.trim();
                        invalid
                            ? setMessage('Por favor complete todos los campos obligatorios')
                            : (isEdit && route.params?.libro
                                ? updateLibro(route.params.libro.id_libro, {
                                    titulo: form.titulo.trim(),
                                    autor: form.autor.trim(),
                                    fecha_publicacion: form.fecha_publicacion.trim(),
                                    categoria: form.categoria,
                                    disponibilidad: form.disponibilidad,
                                    id_biblioteca: route.params.idBiblioteca
                                })
                                : createLibro({
                                    titulo: form.titulo.trim(),
                                    autor: form.autor.trim(),
                                    fecha_publicacion: form.fecha_publicacion.trim(),
                                    categoria: form.categoria,
                                    disponibilidad: form.disponibilidad,
                                    id_biblioteca: route.params.idBiblioteca
                                }))
                                .then(() => {
                                    setMessage(isEdit ? 'Libro actualizado correctamente' : 'Libro creado correctamente');
                                    navigation.navigate('LibrosScreen', { idBiblioteca: route.params.idBiblioteca });
                                })
                                .catch((err: any) => setMessage(err?.message || 'No se pudo guardar el libro'));
                    }}
                    disabled={isLoading}
                >
                    <Text style={bibliotecaTheme.buttonText}>
                        {isLoading ? 'Guardando...' : (isEdit ? 'Actualizar Libro' : 'Crear Libro')}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[bibliotecaTheme.button, { backgroundColor: '#5D3C18' }]}
                    onPress={() => navigation.navigate('LibrosScreen', { idBiblioteca: route.params.idBiblioteca })}
                >
                    <Text style={bibliotecaTheme.buttonText}>Cancelar</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};