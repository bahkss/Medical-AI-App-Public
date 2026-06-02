import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/signupstyle";
import { auth,db } from "../firebaseConfig"; // adjust path
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore"; // Firestore





export default function SignUpScreen({ navigation, setIsLoggedIn } ) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [age, setAge] = useState("");
    const [weight, setWeight] = useState("");
    const [gender, setGender] = useState("male");
    const [secure, setSecure] = useState(true);


// For small warnings
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};

        // Email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) newErrors.email = "Email is required";
        else if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";

        if (!email) newErrors.email = "Email is required";
        if (!password) newErrors.password = "Password is required";
        if (!age) newErrors.age = "Age is required";
        if (!weight) newErrors.weight = "Weight is required";

        // Password rules
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])\S{7,20}$/;

        if (password && !passwordRegex.test(password)) {
            newErrors.password =
                "Password must be 7–20 chars, include upper, lower, number, symbol, and no spaces";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    const handleSignUp = async () => {
        if (!validate()) return;

        try {
            // 1️⃣ Create user in Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            console.log("✅ User created:", user.uid);

            // 2️⃣ Save profile info in Firestore
            await setDoc(doc(db, "users", user.uid), {
                email: email,
                age: age,
                weight: weight,
                gender: gender,
                createdAt: new Date(),
            });


            setIsLoggedIn(true); // go back to login

        } catch (error) {
            console.log("❌ Sign up error:", error.message);
            alert(error.message);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                {/* Icon */}
                <View style={styles.iconWrapper}>
                    <Ionicons name="chatbubble-ellipses" size={26} color="#1E3A8A" />
                </View>

                {/* Title */}
                <Text style={styles.title}>Create Profile</Text>


                {/* Login*/}
                <View style={{ marginTop: -10, marginBottom: 20 }}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                        <Text style={[styles.link,{textAlign: "center"}]}>Log In Here</Text>
                    </TouchableOpacity>
                </View>


                {/* Email */}
                <Text style={styles.label}>Email (User ID)</Text>
                <View style={styles.inputWrapper}>
                    <Ionicons name="mail-outline" size={18} color="#9CA3AF" />
                    <TextInput
                        placeholder="hello@example.com"
                        placeholderTextColor="#9CA3AF"
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>
                {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

                {/* Password */}
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputWrapper}>
                    <Ionicons name="lock-closed-outline" size={18} color="#9CA3AF" />
                    <TextInput
                        placeholder="••••••••"
                        placeholderTextColor="#9CA3AF"
                        secureTextEntry={secure}
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setSecure(!secure)}>
                        <Ionicons
                            name={secure ? "eye-off-outline" : "eye-outline"} // toggle icon
                            size={18}
                            color="#9CA3AF"
                        />
                    </TouchableOpacity>
                </View>
                {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

                {/* Age */}
                <Text style={styles.label}>Age</Text>
                <View style={styles.inputWrapper}>
                    <Ionicons name="calendar-outline" size={18} color="#9CA3AF" />
                    <TextInput
                        placeholder="25"
                        keyboardType="numeric"
                        placeholderTextColor="#9CA3AF"
                        style={styles.input}
                        value={age}
                        onChangeText={setAge}
                    />
                </View>
                {errors.age && <Text style={styles.errorText}>{errors.age}</Text>}

                {/* Gender */}
                <Text style={styles.label}>Gender</Text>
                <View style={styles.genderRow}>
                    <TouchableOpacity
                        style={[
                            styles.genderCard,
                            gender === "male" && styles.genderActive,
                        ]}
                        onPress={() => setGender("male")}
                    >
                        <Ionicons
                            name="male-outline"
                            size={22}
                            color={gender === "male" ? "#1E3A8A" : "#6B7280"}
                        />
                        <Text style={styles.genderText}>Male</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.genderCard,
                            gender === "female" && styles.genderActive,
                        ]}
                        onPress={() => setGender("female")}
                    >
                        <Ionicons
                            name="female-outline"
                            size={22}
                            color={gender === "female" ? "#1E3A8A" : "#6B7280"}
                        />
                        <Text style={styles.genderText}>Female</Text>
                    </TouchableOpacity>
                </View>

                {/* Weight */}
                <Text style={styles.label}>Weight</Text>
                <View style={styles.weightRow}>
                    <View style={[styles.inputWrapper, { flex: 1}]}>
                        <Ionicons name="barbell-outline" size={18} color="#9CA3AF" />
                        <TextInput
                            placeholder="70"
                            keyboardType="numeric"
                            placeholderTextColor="#9CA3AF"
                            style={styles.input}
                            value={weight}
                            onChangeText={setWeight}
                        />
                    </View>

                    <TouchableOpacity style={[styles.unitBox, { marginTop: -19 }]}>
                        <Text style={styles.unitText}>kg</Text>
                    </TouchableOpacity>
                </View>
                {errors.weight && <Text style={[styles.errorText, { marginTop: -40, marginBottom:20 }]}>{errors.weight}</Text>}


                {/* Sign Up */}
                <TouchableOpacity style={styles.signUpBtn} onPress={handleSignUp}>
                    <Text style={styles.signUpText}>Sign Up</Text>
                    <Ionicons name="arrow-forward" size={18} color="#fff" />
                </TouchableOpacity>



                {/* Footer */}
                <Text style={[styles.footerText, {}]}>
                    By continuing, you agree to our{" "}
                    <Text style={styles.link}>Terms</Text> &{" "}
                    <Text style={styles.link}>Privacy</Text>.
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
}
