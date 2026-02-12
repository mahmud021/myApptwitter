import {NavigationContainer} from "@react-navigation/native";
import {createStackNavigator} from "@react-navigation/stack";
import HomeScreen from "./screens/HomeScreen";
import NewTweetScreen from "./screens/NewTweetScreen";
import TweetScreen from "./screens/TweetScreen";
import ProfileScreen from "./screens/ProfileScreen";
import {createDrawerNavigator} from "@react-navigation/drawer";
import SettingsScreen from "./screens/SettngsScreen";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import SearchScreen from "./screens/SearchScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import Feather from '@expo/vector-icons/Feather';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';

const Stack = createStackNavigator()
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const HomeStackNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                title: "",
            }}>
            <Stack.Screen name="Tab" component={TabNavigator}
                          options={{
                              title: "",
                          }}/>
            <Stack.Screen name="New Tweet" component={NewTweetScreen}
                          options={{
                              title: "",
                          }}/>
            <Stack.Screen name="Tweet Screen" component={TweetScreen}
                          options={{
                              title: "",
                          }}/>
            <Stack.Screen name="Profile Screen" component={ProfileScreen} options={{
                title: "",
            }}/>
        </Stack.Navigator>
    )
}
const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={
                {
                    headerShown: false,
                    tabBarShowLabel: true,
                }
            }>
            <Tab.Screen
                name="Home1"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({color, size}) => (
                        <Feather name="home" size={24} color="black"/>)
                }}

            />
            <Tab.Screen name="Search" component={SearchScreen}
                        options={{
                            tabBarIcon: ({color, size}) => (
                                <FontAwesome5 name="search" size={size} color={color}/>)
                        }}/>
            <Tab.Screen name="Notifications" component={NotificationsScreen}
                        options={{
                            tabBarIcon: ({color, size}) => (
                                <Entypo name="bell" size={24} color="black"/>)
                        }}/>
            <Tab.Screen name="settings " component={NotificationsScreen}
                        options={{
                            tabBarIcon: ({color, size}) => (
                                <Entypo name="bell" size={24} color="black"/>)
                        }}/>
        </Tab.Navigator>
    )
}
export default function App() {

    return (
        <NavigationContainer>
            <Drawer.Navigator initialRouteName="Home"
                              screenOptions={{
                                  headerShown: true,
                                  headerTitle: "",
                              }}>
                <Drawer.Screen name="Home" component={HomeStackNavigator}/>
                <Drawer.Screen name="Settings" component={SettingsScreen}/>
            </Drawer.Navigator>
        </NavigationContainer>
    );
}
