import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";

export default function WelcomeScreens({navigation}: any) {
    return (
        <View>
            <Text>WelcomeScreens</Text>
            <Button title="ir a listas"
            onPress={()=>navigation.navigate("Drawer")}/>

        </View>
    );
}

const styles = StyleSheet.create({});
