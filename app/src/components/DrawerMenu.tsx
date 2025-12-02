import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { DrawerContentScrollView, DrawerContentComponentProps } from '@react-navigation/drawer';

interface Props {
    title:      string;
    navigate:   () => void;
}

const BtnDrawer = ( { title, navigate } : Props ) => {
    return(
        <TouchableOpacity
            onPress={ navigate }
        >
            <View
                style={ localStyles.menuBtn }
            >
                <Text
                    style={ localStyles.textBtn }
                >
                    { title }
                </Text>
            </View>
        </TouchableOpacity>
    );
}

export const DrawerMenu = ( { navigation }:DrawerContentComponentProps ) => {

    const { authState, logout } = useContext( AuthContext );

    const assets: string = "./../../assets";

    return(
        <DrawerContentScrollView contentContainerStyle={{ paddingVertical: 20 }}>
            <View
                style={{
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <Image
                    style={localStyles.avatar}
                    source={ (authState?.isLoggedIn && authState.favoriteImage != "") ? { uri: `data:image/jpeg;base64,${authState.favoriteImage}`} : require(assets + "/cnco.jpg") }
                />
                <View>
                    <Text
                        style={{
                            ...localStyles.title,
                            marginTop: 10
                        }}
                    >
                        Username: { (authState?.isLoggedIn) ? authState.username : "CNCO" }
                    </Text>
                </View>
                <View
                    style={localStyles.menuContainer}
                >
                </View>
            </View>
        </DrawerContentScrollView>
    );
}

const localStyles = StyleSheet.create({
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        borderWidth: 2,
        borderColor: '#A66B2B',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#5D3C18',
    },
    menuBtn: {
        backgroundColor: '#DEAF7D',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10,
        marginVertical: 6
    },
    textBtn: {
        color: '#5D3C18',
        fontWeight: '600',
        fontSize: 16
    },
    menuContainer: {
        marginTop: 20,
        width: '100%',
        paddingHorizontal: 10,
    }
});
