import {StatusBar} from 'expo-status-bar';
import {Alert, Button, FlatList, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import IconAnchor from './iconAnchor';
import AntDesign from '@expo/vector-icons/AntDesign';
import {useEffect, useState} from "react";

export default function App() {
    const [text, setText] = useState('');
    const [results, setResults] = useState([]);

    useEffect(() => {
        fetch('https://www.reddit.com/r/aww/.json')
            .then(response => response.json())
            .then(resultsFromServer => {
                setResults(resultsFromServer.data.children)
            })
    }, []);

    const renderItem = ({item}) => (
        <View>
            <Text>{item.data.title}</Text>
        </View>
    );
    const DATA = [
        {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            title: 'First Item',
        },
        {
            id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
            title: 'Second Item',
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d72',
            title: 'Third Item',
        },
    ];

    function onPress() {
        Alert.alert('You tapped so u love Fauzy !');
    }

    return (
        <View style={styles.container}>
            <Text style={{color: "red"}}>heyyyyk up App.js to start working on your app!</Text>
            <Button
                title="Press me"
                onPress={() => Alert.alert('Button with adjusted color pressed')}
            />
            <TouchableOpacity style={styles.button} onPress={onPress}>
                <IconAnchor width={24} height={24} color="blue"/>
                <AntDesign name="android" size={24} color="black"/>
                <Text>Tap if u love fauzy </Text>
            </TouchableOpacity>

            <View style={{marginTop: 10}}>
                <Pressable
                    style={styles.button}
                    onPressIn={() => console.log('onpress in !')}
                    onPressOut={() => console.log('onpress out !')}
                    onLongPress={() => console.log('on long prrss out !')}
                    hitSlop={20}
                >
                    <Text>Pressable Here</Text>
                </Pressable>
                <TextInput
                    style={styles.input}
                    onChangeText={setText}
                    value={text}
                    placeholder="useless placeholder"
                    keyboardType="numeric"
                />
                <Text>{text}</Text>
            </View>
            <View style={{marginTop: 10}}>
                <FlatList
                    data={results}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                />
            </View>
            <StatusBar style="auto"/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#DDDDDD',
        padding: 10,
    },
    input: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10,
    },
});
