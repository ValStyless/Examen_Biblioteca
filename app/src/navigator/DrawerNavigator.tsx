import React from 'react';
import { createDrawerNavigator } from "@react-navigation/drawer";
import { useWindowDimensions } from "react-native";
import { DrawerMenu } from "../components/DrawerMenu";
import { BibliotecaNavigator } from "./BibliotecaNavigator";

export type RootDrawerNavigator = {
    StackNav:           undefined;
    BibliotecaNavigator: undefined;
}

const Navigator = () => {

    const Drawer = createDrawerNavigator<RootDrawerNavigator>();
    const { width } = useWindowDimensions();

    return( 
        <Drawer.Navigator
            initialRouteName="BibliotecaNavigator"
            screenOptions={{
                headerShown: true,
                drawerType: width >= 768 ? "permanent" : "front",
                drawerPosition: "right",
                drawerStyle: {
                    backgroundColor: "white",
                    width: width * 0.7
                },
                headerStyle: {
                    backgroundColor: '#5D3C18',
                },
                headerTintColor: '#F0DCC6',
                headerTitleStyle: {
                    fontWeight: 'bold',
                }
            }}
            drawerContent={ (props) => <DrawerMenu {...props}/> }
        >
            <Drawer.Screen
                name="BibliotecaNavigator"
                component={BibliotecaNavigator}
                options={{ title: 'Bibliotecas' }}
            />
        </Drawer.Navigator>
    );
}

export const DrawerNavigator = () => {

    return <Navigator/>;

    //const { authState } = useContext( AuthContext );

    //return ( authState.isLoggedIn ) ? <Navigator/> : <LoginScreen/>;

}