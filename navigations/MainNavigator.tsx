import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreens from '../screens/WelcomeScreens';
import ListaScreen from '../screens/ListaScreen';
import ListaSectionScreen from '../screens/ListaSectionScreen';
import { NavigationContainer } from '@react-navigation/native';


const Drawer = createDrawerNavigator()
const Stack = createStackNavigator()

//Stack
function MyStack(){
    return(
    <Stack.Navigator>
        <Stack.Screen name='Welcome'component={WelcomeScreens}/>
        <Stack.Screen name='Drawer' component={MyDrawer}/>
    </Stack.Navigator>
    )
}

//DRAWER
function MyDrawer(){
    return(
        <Drawer.Navigator>
            <Drawer.Screen name='Lista' component={ListaScreen}/>
            <Drawer.Screen name="Section" component={ListaSectionScreen}/>
        </Drawer.Navigator>
    )
}

export function MainNavigator(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}

