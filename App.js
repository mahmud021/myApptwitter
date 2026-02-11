import * as React from 'react';
import {View, Text, Button} from 'react-native';
import {NavigationContainer, useFocusEffect} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import {createDrawerNavigator} from "@react-navigation/drawer";

function HomeScreen({navigation}) {
    return (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Text>Home Screen</Text>
            <Button
                title={"Go to Details"}
                onPress={() => {
                    /* 1. Navigate to the Details route with params */
                    navigation.navigate('Details', {
                        itemId: 86,
                        otherParam: 'anything you want here',
                        otherParam2: 'testing ',
                    });
                }}
            />

        </View>
    );
}

function DetailsScreen({ route}) {
    useFocusEffect(
        React.useCallback(() => {
            // Do something when the screen is focused
            console.log('ProfileScreen focus effect');

            return () => {
                // Do something when the screen is unfocused
                // Useful for cleanup functions
                console.log('ProfileScreen focus effect cleanup');
            };
        }, [])
    );
    return (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Text>Details Screen for </Text>
            <Text>Details Screen for </Text>
            <Text>Details Screen for </Text>
        </View>
    );
}

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();


// export default function App() {
//     return (
//         <NavigationContainer>
//             <Stack.Navigator>
//                 <Stack.Screen name="Home" component={HomeScreen} options={
//                     {title: "Dashbord"}
//                 }/>
//                 <Stack.Screen name="Details" component={DetailsScreen}/>
//             </Stack.Navigator>
//         </NavigationContainer>
//     );
// }
export default function App() {
    return (
        <NavigationContainer>
            <Drawer.Navigator>
                <Drawer.Screen name="Home" component={HomeScreen} />
                <Drawer.Screen name="Details" component={DetailsScreen} />
            </Drawer.Navigator>
        </NavigationContainer>
    );
}