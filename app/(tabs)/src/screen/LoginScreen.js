import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/loginstyle";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";  // if LoginScreen.js is in src/screen/
import SignupScreen from "../screen/SignUpScreen";
import AppNavigator from "../navigation/navigation";


export default function LoginScreen({ navigation, setIsLoggedIn }) {


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [secure, setSecure] = useState(true);
    const [errors, setErrors] = useState({});

    // 🔹 Add this function inside component
    const handleLogin = async () => {
        const newErrors = {};

        if (!email) newErrors.email = "Email is required";
        if (!password) newErrors.password = "Password is required";

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            console.log("✅ Logged in successfully!");

            setIsLoggedIn(true);

        } catch (error) {
            console.log("❌ Login error:", error.code);

            const newErrors = {};

            if (error.code === "auth/invalid-email") {
                newErrors.email = "Invalid email format";
            }

            // 🔥 THIS is the important one
            if (error.code === "auth/invalid-credential") {
                newErrors.general = "Incorrect email or password";
            }

            if (error.code === "auth/too-many-requests") {
                newErrors.general = "Too many attempts. Try again later.";
            }

            // fallback
            if (Object.keys(newErrors).length === 0) {
                newErrors.general = error.message;
            }

            setErrors(newErrors);
        }
    };

    return (
        <View style={styles.container}>
            {/* Logo */}
            <View style={styles.logoContainer}>
                <Ionicons name="chatbubble-ellipses" size={26} color="#fff" />
            </View>

            {/* Title */}
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>
                Sign in to continue your conversation
            </Text>

            {/* Email */}
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={18} color="#9ca3af" />
                <TextInput
                    style={styles.input}
                    placeholder="hello@example.com"
                    placeholderTextColor="#9ca3af"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={18} color="#9ca3af" />
                <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor="#9ca3af"
                    secureTextEntry={secure}
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setSecure(!secure)}>
                    <Ionicons
                        name={secure ? "eye-off-outline" : "eye-outline"}
                        size={18}
                        color="#9ca3af"
                    />
                </TouchableOpacity>
            </View>
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

            {/* Forgot password */}
            <TouchableOpacity style={styles.forgotContainer}>

            </TouchableOpacity>

            {errors.general && (
                <Text style={[styles.errorText, { textAlign: "center" }]}>
                    {errors.general}
                </Text>
            )}

            {/* Login button */}
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>

            {/* Sign up */}
            <View style={styles.signupContainer}>
                <Text style={styles.signupText}>Don’t have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
                    <Text style={styles.signupLink}>Sign up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

