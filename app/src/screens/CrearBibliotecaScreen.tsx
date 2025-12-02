import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useBibliotecaApi } from '../hooks/useBibliotecaApi';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';
import { Biblioteca } from '../interfaces/bibliotecainterfaces';
import { RootStackParamList } from './BibliotecasScreen';

type CrearBibliotecaRouteProp = RouteProp<RootStackParamList, 'CrearBiblioteca'>;

export const CrearBibliotecaScreen = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const route = useRoute<CrearBibliotecaRouteProp>();
    const { createBiblioteca, updateBiblioteca, isLoading } = useBibliotecaApi();
    
    const [form, setForm] = useState({
        nombre: '',
        direccion: '',
        telefono: '',
        responsable: '',
        latitud: '',
        longitud: ''
    });

    const [message, setMessage] = useState<string | null>(null);

    const isEdit = !!route.params?.biblioteca;

    useEffect(() => {
        route.params?.biblioteca && setForm({
            nombre: route.params.biblioteca.nombre || '',
            direccion: route.params.biblioteca.direccion || '',
            telefono: route.params.biblioteca.telefono || '',
            responsable: route.params.biblioteca.responsable || '',
            latitud: route.params.biblioteca.latitud?.toString() || '',
            longitud: route.params.biblioteca.longitud?.toString() || ''
        });
    }, [route.params]);

    return (
        <View style={bibliotecaTheme.container}>
            <ScrollView contentContainerStyle={{ padding: 20 }}>

                {message ? (
                    <View style={{ paddingVertical: 8 }}>
                        <Text style={{ color: message.includes('No') || message.includes('error') ? '#b00020' : '#00695c' }}>
                            {message}
                        </Text>
                    </View>
                ) : null}

                <Text style={bibliotecaTheme.inputLabel}>
                    Nombre (obligatorio)

                </Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Nombre de la biblioteca"
                    value={form.nombre}
                    onChangeText={(text) => setForm(prev => ({ ...prev, nombre: text }))}
                />

                <Text style={bibliotecaTheme.inputLabel}>
                    Direccion(obligatorio)</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Direccion completa"
                    value={form.direccion}
                    onChangeText={(text) => setForm(prev => ({ ...prev, direccion: text }))}
                />

                <Text style={bibliotecaTheme.inputLabel}>Telefono(obligatorio)

                </Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="+597297237913"
                    value={form.telefono}
                    onChangeText={(text) => setForm(prev => ({ ...prev, telefono: text }))}
                    keyboardType="phone-pad"
                />

                <Text style={bibliotecaTheme.inputLabel}>Responsable(obligatorio)</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Nombre del responsable"
                    value={form.responsable}
                    onChangeText={(text) => setForm(prev => ({ ...prev, responsable: text }))}
                />

                <Text style={bibliotecaTheme.inputLabel}>Latitud (opcional)</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Ej: 19.4326"
                    value={form.latitud}
                    onChangeText={(text) => setForm(prev => ({ ...prev, latitud: text }))}
                    keyboardType="numeric"
                />

                <Text style={bibliotecaTheme.inputLabel}>Longitud (opcional)</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Ej: -99.1332"
                    value={form.longitud}
                    onChangeText={(text) => setForm(prev => ({ ...prev, longitud: text }))}
                    keyboardType="numeric"
                />

                <TouchableOpacity 
                    style={[bibliotecaTheme.button, { marginTop: 20 }]} 
                    onPress={async () => {
                        setMessage(null);
                        const bibliotecaData = {
                            nombre: form.nombre.trim(),
                            direccion: form.direccion.trim(),
                            telefono: form.telefono.trim(),
                            responsable: form.responsable.trim(),
                            latitud: form.latitud ? parseFloat(form.latitud) : undefined,
                            longitud: form.longitud ? parseFloat(form.longitud) : undefined
                        };
                        const invalid = !bibliotecaData.nombre || !bibliotecaData.direccion || !bibliotecaData.telefono || !bibliotecaData.responsable;
                        invalid
                            ? setMessage('Por favor complete todos los campos obligatorios *')
                            : (isEdit && route.params?.biblioteca
                                ? updateBiblioteca(route.params.biblioteca.id_biblioteca, bibliotecaData)
                                : createBiblioteca(bibliotecaData))
                                .then(() => {
                                    setMessage(isEdit ? 'Biblioteca actualizada correctamente' : 'Biblioteca creada correctamente');
                                    navigation.navigate('BibliotecasScreen');
                                })
                                .catch((err: any) => setMessage(err?.message || 'No se pudo guardar la biblioteca'));
                    }}
                    disabled={isLoading}
                >
                    <Text style={bibliotecaTheme.buttonText}>
                        {isLoading ? 'Guardando...' : (isEdit ? 'Actualizar Biblioteca' : 'Crear Biblioteca')}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[bibliotecaTheme.button, { backgroundColor: '#5D3C18', marginTop: 12 }]}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={bibliotecaTheme.buttonText}>
                        Cancelar</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};