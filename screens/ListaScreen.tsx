import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

export default function ListaScreen() {
    const[data, setData] = useState([])

    useEffect(()=>{
            cargarDatos()
            console.log(data); 
    
        },[])
    

    async function cargarDatos() {
        const resp = await fetch('https://jritsqmet.github.io/web-api/video_juegos.json');
        const json = await resp.json();
        setData(json.videojuegos);
    }

    type juego={
        titulo:String
    }
    return (
        <View>
            <Text>ListaScreen</Text>
            <FlatList
                data={data}
                renderItem={ ({item} : {item:juego})=>
                <Text>{item.titulo}</Text>}/>
        </View>
    )
}

const styles = StyleSheet.create({})