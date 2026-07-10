import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Tarjeta1 from '../components/Tarjeta1'

export default function ListaScreen() {
    const [data, setData] = useState([])

    useEffect(() => {
        cargarDatos()
        console.log(data);

    }, [])


    async function cargarDatos() {
        const resp = await fetch('https://jritsqmet.github.io/web-api/video_juegos.json');
        const json = await resp.json();
        setData(json.videojuegos);
    }

    type juego = {
        titulo: String
    }
    return (
        <View>
            <Text>ListaScreen</Text>
            <FlatList
                data={data}
                renderItem={({ item }) =>
                    <Tarjeta1 datos={item} />
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({})