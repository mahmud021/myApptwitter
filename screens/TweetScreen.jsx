import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';

export default function TweetScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.ProfileContainer}>
                <TouchableOpacity style={styles.flexRow}>
                    <Image
                        style={styles.avatar}
                        source={{
                            uri: 'https://reactnative.dev/img/tiny_logo.png',
                        }}
                    />
                    <View>
                        <Text style={styles.tweetName}>Andre Madaan a</Text>
                        <Text style={styles.tweetHandle}>@adcmndre</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Entypo name="dots-three-vertical" size={24} color="gray"/>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    avatar: {
        width: 50,
        height: 50,
        marginRight: 8,
        borderRadius: 25,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
    },
    flexRow: {
        flexDirection: 'row',
    },
    ProfileContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 10,
    },
    tweetName: {
        fontWeight: 'bold',
        color: '#222222',
    },
    tweetHandle: {
        color: 'gray',
        marginTop:4,

    }
});