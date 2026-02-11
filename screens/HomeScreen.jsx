import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import {NavigationContainer} from "@react-navigation/native";

export default function HomeScreen({navigation}) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Home Screen / feed</Text>
            <Button
                title="New tweet"
                onPress={() => navigation.navigate('New Tweet')}
            />
          <Button
                title="Tweet Screen"
                onPress={() => navigation.navigate('Tweet Screen')}
            />
          <Button
                title="Profile tweet"
                onPress={() => navigation.navigate('Profile Screen')}
            />


        < /View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
    },
});