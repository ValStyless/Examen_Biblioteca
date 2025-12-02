import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Libro, Categoria } from '../interfaces/bibliotecainterfaces';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';

interface Props {
    libro: Libro;
    onEdit: () => void;
    onDelete: () => void;
}

export const LibroCard = ({ libro, onEdit, onDelete }: Props) => {
    return (
        <View style={bibliotecaTheme.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flex: 1 }}>
                    <Text style={bibliotecaTheme.cardTitle}>
                        {libro.titulo}</Text>
                    
                    <View style={bibliotecaTheme.cardSection}>
                        <Text style={bibliotecaTheme.cardText}>
                            Autor: {libro.autor}
                            </Text>
                        <Text style={bibliotecaTheme.cardText}>
                            Categoria: {libro.categoria}
                        </Text>
                        <Text style={bibliotecaTheme.cardText}>
                            Publicacion: {new Date(libro.fecha_publicacion).toLocaleDateString('es-ES')}
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
                            <Text style={bibliotecaTheme.cardText}>
                                Disponibilidad:
                            </Text>
                            <View style={[
                                bibliotecaTheme.status,
                                { backgroundColor: libro.disponibilidad ? '#4CAF50' : '#F44336' }
                            ]}>
                                <Text style={[bibliotecaTheme.statusText, { color: 'white' }]}>
                                    {libro.disponibilidad ? 'DISPONIBLE' : 'PRESTADO'}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                
                <View style={{ marginLeft: 10, alignItems: 'flex-end' }}>
                    <TouchableOpacity 
                        style={[bibliotecaTheme.button, bibliotecaTheme.buttonIcon, { backgroundColor: '#5D3C18', marginBottom: 5 }]} 
                        onPress={onEdit}
                    >
                        <Text style={bibliotecaTheme.buttonTextCrud}>Editar
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[bibliotecaTheme.button, bibliotecaTheme.buttonIcon, { backgroundColor: '#8B0000' }]} 
                        onPress={onDelete}
                    >
                        <Text style={bibliotecaTheme.buttonTextCrud}>Eliminar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};