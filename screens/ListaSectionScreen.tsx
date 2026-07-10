import { SectionList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Tarjeta2 from '../components/Tarjeta2'

export default function ListaSectionScreen() {

    const [datos, setdatos] = useState([])

    useEffect(() => {
        cargarDatos()
    }, [])

    async function cargarDatos() {
        const resp = await fetch('https://jritsqmet.github.io/web-api/assets/data/api2/sections/crash-s.json');
        const json = await resp.json();
        setdatos(json);
    }

    return (
        <View>
            <Text>ListaSectionScreen</Text>

            <SectionList
                sections={datos}
                keyExtractor={(item: any, index) => index.toString()}

                renderItem={({ item }) => (
                    <Tarjeta2 datos={item} />
                )}

                renderSectionHeader={({ section }) => (
                    <Text style={styles.titulo}>
                        {section.title}
                    </Text>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 25,
        fontWeight: 'bold',
        margin: 10
    }
})