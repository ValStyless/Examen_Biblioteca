import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

interface Props {
    titulo: string;
    color: string;
    action: () => void;
    style?: ViewStyle;
    disabled?: boolean;
}

export const BtnTouch = ({ titulo, color, action, style, disabled = false }: Props) => {
    return (
        <TouchableOpacity
            onPress={action}
            disabled={disabled}
            activeOpacity={0.8}
        >
            <View
                style={[
                    styles.btn,
                    { backgroundColor: disabled ? '#CCCCCC' : color },
                    style
                ]}
            >
                <Text style={styles.text}>
                    {titulo}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    btn: {
        alignContent: "center",
        alignItems: "center",
        borderRadius: 20,
        borderColor: "black",
        borderWidth: 2,
        backgroundColor: "blue",
        height: 50,
        justifyContent: "center",
        margin: 5,
        width: 200,
    },
    text: {
        color: "white",
        fontSize: 20,
        fontWeight: 'bold',
    }
});