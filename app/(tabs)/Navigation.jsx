import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// import Dashboard from "./Dashboard";
// import ProfileSummary from "./ProfileSummary";

const Stack = createNativeStackNavigator();

const Navigation = () => {

    return (

        <NavigationContainer>

            <Stack.Navigator initialRouteName="SplashScreen">

                {/* <Stack.Screen name="Dashboard" component={Dashboard} /> */}
                <Stack.Screen name="Create" component={Create} />
                <Stack.Screen naame="SplashScree" component={SplashScreen} />
                <Stack.Screen naame="Display" component={Display} />
            
            </Stack.Navigator>

        </NavigationContainer>

    )

}

export default Navigation;