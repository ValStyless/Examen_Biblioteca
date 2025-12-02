import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    ScrollView, 
    Alert,
    KeyboardAvoidingView,
    Platform 
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { usePrestamoApi } from '../hooks/usePrestamoApi';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';
import { Prestamo, Estatus } from '../interfaces/bibliotecainterfaces';

type RootStackParamList = {
    PrestamosScreen: { idBiblioteca: number };
    CrearPrestamo: { idBiblioteca: number; prestamo?: Prestamo };
};

type CrearPrestamoRouteProp = RouteProp<RootStackParamList, 'CrearPrestamo'>;

export const CrearPrestamoScreen = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const route = useRoute<CrearPrestamoRouteProp>();
    const { createPrestamo, updatePrestamo, isLoading } = usePrestamoApi();
    
    const [form, setForm] = useState({
        usuario: '',
        fecha_prestamo: new Date().toISOString().split('T')[0],
        fecha_limite: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        fecha_devolucion: '',
        estatus: Estatus.ACTIVO,
        id_libro: ''
    });

    const isEdit = !!route.params?.prestamo;

    useEffect(() => {
        if (isEdit && route.params.prestamo) {
            const prestamo = route.params.prestamo;
            setForm({
                usuario: prestamo.usuario || '',
                fecha_prestamo: prestamo.fecha_prestamo.split('T')[0] || '',
                fecha_limite: prestamo.fecha_limite.split('T')[0] || '',
                fecha_devolucion: prestamo.fecha_devolucion ? prestamo.fecha_devolucion.split('T')[0] : '',
                estatus: prestamo.estatus || Estatus.ACTIVO,
                id_libro: prestamo.id_libro.toString() || ''
            });
        }
    }, [isEdit, route.params]);

    const handleInputChange = (field: keyof typeof form, value: string | Estatus) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        if (!form.usuario.trim() || !form.fecha_prestamo.trim() || !form.fecha_limite.trim() || !form.id_libro.trim()) {
            Alert.alert('Error', 'Por favor complete todos los campos obligatorios');
            return;
        }

        const prestamoData = {
            usuario: form.usuario.trim(),
            fecha_prestamo: form.fecha_prestamo.trim(),
            fecha_limite: form.fecha_limite.trim(),
            fecha_devolucion: form.fecha_devolucion.trim() || undefined,
            estatus: form.estatus,
            id_libro: parseInt(form.id_libro),
            id_biblioteca: route.params.idBiblioteca
        };

        try {
            if (isEdit && route.params.prestamo) {
                await updatePrestamo(route.params.prestamo.id_prestamo, prestamoData);
                Alert.alert('Éxito', 'Prestamo actualizado correctamente');
            } else {
                await createPrestamo(prestamoData);
                Alert.alert('Éxito', 'Prestamo creado correctamente');
            }
            navigation.navigate('PrestamosScreen', { idBiblioteca: route.params.idBiblioteca });
        } catch (error: any) {
            Alert.alert('Error', error.message || 'No se pudo guardar el prestamo');
        }
    };

    return (
        <KeyboardAvoidingView 
            style={bibliotecaTheme.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text style={bibliotecaTheme.inputLabel}>
                    Usuario *</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="Nombre del usuario"
                    value={form.usuario}
                    onChangeText={(text) => handleInputChange('usuario', text)}
                />

                <Text style={bibliotecaTheme.inputLabel}>
                    ID del Libro *
                </Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="ID numérico del libro"
                    value={form.id_libro}
                    onChangeText={(text) => handleInputChange('id_libro', text)}
                    keyboardType="numeric"
                />

                <Text style={bibliotecaTheme.inputLabel}>
                    Fecha de prestamo *</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="YYYY-MM-DD"
                    value={form.fecha_prestamo}
                    onChangeText={(text) => handleInputChange('fecha_prestamo', text)}
                />

                <Text style={bibliotecaTheme.inputLabel}>Fecha imite *</Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="YYYY-MM-DD"
                    value={form.fecha_limite}
                    onChangeText={(text) => handleInputChange('fecha_limite', text)}
                />

                <Text style={bibliotecaTheme.inputLabel}>
                    Fecha de devolucion (opcional)
                </Text>
                <TextInput
                    style={bibliotecaTheme.input}
                    placeholder="YYYY-MM-DD"
                    value={form.fecha_devolucion}
                    onChangeText={(text) => handleInputChange('fecha_devolucion', text)}
                />

                <Text style={bibliotecaTheme.inputLabel}>
                    Estatus
                </Text>
                <View style={bibliotecaTheme.pickerContainer}>
                    {Object.values(Estatus).map((est) => (
                        <TouchableOpacity
                            key={est}
                            style={[
                                { padding: 10, borderBottomWidth: 1, borderBottomColor: '#A66B2B' },
                                form.estatus === est && { backgroundColor: '#DEAF7D' }
                            ]}
                            onPress={() => handleInputChange('estatus', est)}
                        >
                            <Text style={bibliotecaTheme.cardText}>{est}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity 
                    style={[bibliotecaTheme.button, { marginTop: 30 }]} 
                    onPress={handleSubmit}
                    disabled={isLoading}
                >
                    <Text style={bibliotecaTheme.buttonText}>
                        {isLoading ? 'Guardando...' : (isEdit ? 'Actualizar Prestamo' : 'Crear Prestamo')}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[bibliotecaTheme.button, { backgroundColor: '#5D3C18' }]}
                    onPress={() => navigation.navigate('PrestamosScreen', { idBiblioteca: route.params.idBiblioteca })}
                >
                    <Text style={bibliotecaTheme.buttonText}>Cancelar</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};