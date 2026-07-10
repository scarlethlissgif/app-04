import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Tarjeta2(props: any) {

    function mensaje(titulo: string, mensaje: string) {
        Alert.alert("titulo.mensaje")
    }

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => mensaje(props.datos.name, props.datos.description)}
        >

            <Text>{props.datos.name}</Text>

            <View style={{ flexDirection: 'row' }}>

                <Text style={{ width: '70%' }}>
                    {props.datos.description}
                </Text>

                <Image
                    style={styles.img}
                    source={{ uri: props.datos.image }}
                />

            </View>

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    img: {
        width: 70,
        height: 100,
        resizeMode: 'contain'
    },

    container: {
        backgroundColor: "#f0b4d2",
        margin: 5,
        borderRadius: 10,
        padding: 10
    }
})