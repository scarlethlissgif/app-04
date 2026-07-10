import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Tarjeta1(props: any) {

    function mensaje(titulo: string, mensaje: string) {
        Alert.alert('Bienvenido')
    }

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => mensaje(props.datos.titulo, props.datos.genero)}
        >

            <Text style={styles.titulo}>{props.datos.titulo}</Text>

            <Text>Género: {props.datos.genero}</Text>

            <Text>Precio: ${props.datos.precio}</Text>

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#f0b4d2",
        margin: 5,
        borderRadius: 10,
        padding: 10
    },
    titulo: {
        fontSize: 18,
        fontWeight: "bold"
    }
})