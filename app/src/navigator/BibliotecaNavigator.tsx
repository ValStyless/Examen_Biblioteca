import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { BibliotecasScreen } from '../screens/BibliotecasScreen';
import { CrearBibliotecaScreen } from '../screens/CrearBibliotecaScreen';
import { LibrosScreen } from '../screens/LibrosScreen';
import { CrearLibroScreen } from '../screens/CrearLibroScreen';
import { PrestamosScreen } from '../screens/PrestamosScreen';
import { CrearPrestamoScreen } from '../screens/CrearPrestamoScreen';

export type RootStackParamList = {
    BibliotecasScreen: undefined;
    CrearBiblioteca: { biblioteca?: any };
    LibrosScreen: { idBiblioteca: number };
    CrearLibro: { idBiblioteca: number; libro?: any };
    PrestamosScreen: { idBiblioteca: number };
    CrearPrestamo: { idBiblioteca: number; prestamo?: any };
};

const Stack = createStackNavigator<RootStackParamList>();

export const BibliotecaNavigator = () => {
    return (
        <Stack.Navigator
            initialRouteName="BibliotecasScreen"
            screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: '#F0DCC6' }
            }}
        >
            <Stack.Screen 
                name="BibliotecasScreen" 
                component={BibliotecasScreen} 
            />
            <Stack.Screen 
                name="CrearBiblioteca" 
                component={CrearBibliotecaScreen}
            />
            <Stack.Screen 
                name="LibrosScreen" 
                component={LibrosScreen} 
            />
            <Stack.Screen 
                name="CrearLibro" 
                component={CrearLibroScreen} 
            />
            <Stack.Screen 
                name="PrestamosScreen"
                component={PrestamosScreen}
            />
            <Stack.Screen 
                name="CrearPrestamo" 
                component={CrearPrestamoScreen} 
            />
        </Stack.Navigator>
    );
};