import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Linking } from 'react-native';
import { Biblioteca } from '../interfaces/bibliotecainterfaces';
import { bibliotecaTheme } from '../themes/bibliotecaTheme';
import { useLocation } from '../hooks/useLocation';

interface Props {
    biblioteca: Biblioteca;
    onEdit: () => void;
    onDelete: () => void;
    onViewLibros: () => void;
    onViewPrestamos: () => void;
}

export const BibliotecaCard = ({ biblioteca, onEdit, onDelete, onViewLibros, onViewPrestamos }: Props) => {

    const lat = biblioteca.latitud ?? 19.4326;
    const lon = biblioteca.longitud ?? -99.1332;

    const { location } = useLocation();

    const RNMaps = Platform.OS !== 'web' ? require('react-native-maps') : null;
    const MapView: any = RNMaps ? (RNMaps.default || RNMaps.MapView || RNMaps) : null;
    const Marker: any = RNMaps ? (RNMaps.Marker || RNMaps.default?.Marker) : null;

    const openExternalMaps = async () => {
        const origin = location ? `${location.coords.latitude},${location.coords.longitude}` : '';
        const destination = `${lat},${lon}`;
        const url = origin
            ? `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`
            : `https://www.google.com/maps/search/?api=1&query=${destination}`;
        try {
            const supported = await Linking.canOpenURL(url);
            if (supported) await Linking.openURL(url);
        } catch (e) {
            console.warn('No se pudo abrir el mapa', e);
        }
    };

    return (
        <View style={bibliotecaTheme.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ flex: 1 }}>
                    <Text style={bibliotecaTheme.cardTitle}>{biblioteca.nombre}</Text>

                    <View style={bibliotecaTheme.cardSection}>
                        <Text style={bibliotecaTheme.cardText}>
                            Telefono: {biblioteca.telefono}
                        </Text>
                        <Text style={bibliotecaTheme.cardText}>
                            Responsable: {biblioteca.responsable}
                        </Text>
                        <Text style={bibliotecaTheme.cardText}>
                            Ubicacion: {biblioteca.direccion}</Text>
                    </View>

                    <View style={bibliotecaTheme.buttonRow}>
                        <TouchableOpacity
                            style={[bibliotecaTheme.button, bibliotecaTheme.smallButton, { flex: 1, marginRight: 5 }]}
                            onPress={onViewLibros}
                        >
                            <Text style={bibliotecaTheme.buttonText}>
                                Libros
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[bibliotecaTheme.button, bibliotecaTheme.smallButton, { flex: 1, marginLeft: 5 }]}
                            onPress={onViewPrestamos}
                        >
                            <Text style={bibliotecaTheme.buttonText}>
                                Prestamos
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={{ marginLeft: 10, alignItems: 'flex-end' }}>
                    <TouchableOpacity
                        style={[bibliotecaTheme.button, bibliotecaTheme.buttonIcon, { backgroundColor: '#5D3C18', marginBottom: 5 }]}
                        onPress={onEdit}
                    >
                        <Text style={bibliotecaTheme.buttonTextCrud}>
                            Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[bibliotecaTheme.button, bibliotecaTheme.buttonIcon, { backgroundColor: '#8B0000' }]}
                        onPress={onDelete}
                    >
                        <Text style={bibliotecaTheme.buttonTextCrud}>
                            Eliminar
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.mapWrapper}>
                {MapView && Marker ? (
                    // plataforma nativa: mostrar MapView embebido
                    <MapView
                        style={styles.map}
                        initialRegion={{
                            latitude: lat,
                            longitude: lon,
                            latitudeDelta: 0.01,
                            longitudeDelta: 0.01,
                        }}
                        showsUserLocation={!!location}
                        loadingEnabled
                    >
                        <Marker
                            coordinate={{ latitude: lat, longitude: lon }}
                            title={biblioteca.nombre}
                            description={biblioteca.direccion}
                        />
                        {location && (
                            <Marker
                                coordinate={{
                                    latitude: location.coords.latitude,
                                    longitude: location.coords.longitude,
                                }}
                                title="Tu ubicación"
                                pinColor="blue"
                            />
                        )}
                    </MapView>
                ) : (
                    // web o cuando react-native-maps no está disponible: placeholder y abrir mapa externo
                    <TouchableOpacity style={styles.placeholder} onPress={openExternalMaps} activeOpacity={0.8}>
                        <Text style={bibliotecaTheme.cardText}>
                            Ver ubicación</Text>
                    </TouchableOpacity>
                )}
                <View style={styles.mapOverlay}>
                    <Text style={bibliotecaTheme.cardText}>{location ? 'Ruta disponible desde tu ubicación' : 'Ubicación del dispositivo no disponible'}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    mapWrapper: {
        height: 180,
        marginTop: 12,
        borderRadius: 8,
        overflow: 'hidden',
    },
    map: {
        flex: 1,
    },
    placeholder: {
        flex: 1,
        backgroundColor: '#EFEFEF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapOverlay: {
        position: 'absolute',
        left: 8,
        right: 8,
        bottom: 8,
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: 8,
        borderRadius: 6,
        elevation: 3,
    },
});