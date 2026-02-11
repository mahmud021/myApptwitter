import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NewTweetScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>New Tweet Screen</Text>
        </View>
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