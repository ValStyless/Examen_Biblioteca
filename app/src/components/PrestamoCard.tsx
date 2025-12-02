import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Prestamo, Estatus } from '../interfaces/bibliotecainterfaces';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';

interface Props {
    prestamo: Prestamo;
    onEdit: () => void;
    onDelete: () => void;
}

export const PrestamoCard = ({ prestamo, onEdit, onDelete }: Props) => {
    const STATUS_MAP: Record<string, { color: string; text: string }> = {
        [Estatus.ACTIVO]:  { color: '#4CAF50', text: 'ACTIVO' },
        [Estatus.DEVUELTO]:{ color: '#2196F3', text: 'DEVUELTO' },
        [Estatus.VENCIDO]: { color: '#F44336', text: 'VENCIDO' }
    };

    const info = STATUS_MAP[prestamo.estatus] || { color: '#5D3C18', text: prestamo.estatus };
    return (
        <View style={bibliotecaTheme.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flex: 1 }}>
                    <View style={bibliotecaTheme.tableRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={[bibliotecaTheme.cardText, 
                                { fontWeight: 'bold' }]}>
                                Libro:
                            </Text>
                            <Text style={bibliotecaTheme.cardText}>
                                {prestamo.libro?.titulo || `ID: ${prestamo.id_libro}`}
                            </Text>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={[bibliotecaTheme.cardText, 
                                { fontWeight: 'bold' }]}>
                                Usuario:
                                </Text>
                            <Text style={bibliotecaTheme.cardText}>
                                {prestamo.usuario}</Text>
                        </View>
                    </View>
                    <View style={bibliotecaTheme.tableRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={[bibliotecaTheme.cardText, 
                                { fontWeight: 'bold' }]}>
                                Prestamo:</Text>
                            <Text style={bibliotecaTheme.cardText}>{new Date(prestamo.fecha_prestamo).toLocaleDateString('es-ES')}

                            </Text>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={[bibliotecaTheme.cardText, { fontWeight: 'bold' }]}>Límite:</Text>
                            <Text style={bibliotecaTheme.cardText}>{new Date(prestamo.fecha_limite).toLocaleDateString('es-ES')}</Text>
                        </View>
                    </View>
                    
                    <View style={bibliotecaTheme.tableRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={[bibliotecaTheme.cardText, 
                                { fontWeight: 'bold' }]}>
                                Devolucion:</Text>
                            <Text style={bibliotecaTheme.cardText}>
                                {prestamo.fecha_devolucion ? new Date(prestamo.fecha_devolucion).toLocaleDateString('es-ES') : 'Pendiente'}
                            </Text>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={[bibliotecaTheme.cardText, { fontWeight: 'bold' }]}>
                                Estatus:</Text>
                            <View style={[
                                bibliotecaTheme.status, 
                                { backgroundColor: info.color }
                            ]}>
                                <Text style={[bibliotecaTheme.statusText, { color: 'white' }]}>
                                    {info.text}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
                
                <View style={{ marginLeft: 10, alignItems: 'flex-end' }}>
                    <TouchableOpacity 
                        style={[bibliotecaTheme.button, bibliotecaTheme.buttonIcon, 
                            { backgroundColor: '#5D3C18', marginBottom: 5 }]} 
                        onPress={onEdit}
                    >
                        <Text style={bibliotecaTheme.buttonTextCrud}>
                            Editar</Text>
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