import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import LoginScreen from "../screen/LoginScreen";
import SignupScreen from "../screen/SignUpScreen";
import HomeScreen from "../screen/DashboardScreen";
import ProfileScreen from "../screen/UserProfile";
import ChatScreen from "../screen/ChatScreen";
import EditUserProfileScreen from "../screen/EditUserProfile";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {isLoggedIn ? (
                <>
                    <Stack.Screen name="Home">
                        {(props) => <HomeScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
                    </Stack.Screen>
                    <Stack.Screen name="Profile">
                        {(props) => <ProfileScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
                    </Stack.Screen>
                    <Stack.Screen name="EditProfile" component={EditUserProfileScreen} />
                    <Stack.Screen
                        name="Chat"
                        component={ChatScreen}
                        options={{ unmountOnBlur: true }}
                    />
                </>
            ) : (
                <>
                    <Stack.Screen name="Login">
                        {(props) => <LoginScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
                    </Stack.Screen>
                    <Stack.Screen name="Signup">
                        {(props) => <SignupScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
                    </Stack.Screen>
                </>
            )}
        </Stack.Navigator>
    );
}