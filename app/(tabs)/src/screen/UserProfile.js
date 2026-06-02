import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/userprofilestyle";
import {auth ,db} from "../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";



export default function UserProfileScreen({ navigation, setIsLoggedIn }) {
    const user = auth.currentUser;
    const email = user?.email;
    const username = email?.split("@")[0];

    const formattedName = username
        ? username.charAt(0).toUpperCase() + username.slice(1)
        : "User";

    const [age, setAge] = useState(null);
    const [weight, setWeight] = useState(null);
    const [gender, setGender] = useState(null);

    useEffect(() => {
        const fetchUserProfile = async () => {
            const user = auth.currentUser;
            if (!user) return;

            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                setAge(data.age);
                setWeight(data.weight);
                setGender(data.gender);
            } else {
                console.log("No user profile found!");
            }
        };

        fetchUserProfile();
    }, []);



    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={[styles.header,{marginTop:20}]}>
                <TouchableOpacity onPress={() => navigation?.goBack()}>
                    <Ionicons name="chevron-back" size={22} color="#1F2937" />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Profile</Text>
                <View style={{ width: 22 }} />
            </View>

            {/* Avatar */}
            <View style={styles.avatarSection}>
                <View style={styles.avatarWrapper}>
                    <Ionicons name="person" size={42} color="#1E3A8A" />
                    {/*<View style={styles.editIcon}>
                        <Ionicons name="camera" size={14} color="#fff" />
                    </View>*/}
                </View>

                <Text style={styles.name}>{formattedName}</Text>
            </View>

            {/* Personal Details */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Personal Details</Text>

                <DetailRow
                    icon="calendar-outline"
                    label="Age"
                    value={`${age} years`}  // ✅ Correct
                />
                <DetailRow
                    icon="male-female-outline"
                    label="Gender"
                    value={gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : ""}
                />
                <DetailRow
                    icon="barbell-outline"
                    label="Weight"
                    value={`${weight} kg`}
                />
                <DetailRow
                    icon="mail-outline"
                    label="Email (User ID)"
                    value={email}
                />
            </View>

            {/* Buttons */}
            <TouchableOpacity style={styles.editBtn}
                              onPress={() => navigation.navigate("EditProfile")}
            >
                <Text style={styles.editBtnText}>Edit Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.logoutBtn}
                onPress={() => {
                    // ✅ Set the logged-in state to false
                    setIsLoggedIn(false);

                    // ✅ Optional: clear any local state if needed
                    // For example, you can clear any user info in context or state

                    // ✅ Navigate to Login screen (if you want explicit navigation)
                    // navigation.replace ensures they cannot go back
                    navigation.replace("Login");
                }}
            >
                <Ionicons name="log-out-outline" size={18} color="#EF4444" />
                <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}

/* Detail Row Component */
const DetailRow = ({ icon, label, value }) => (
    <View style={styles.detailRow}>
        <View style={styles.detailLeft}>
            <Ionicons name={icon} size={18} color="#6B7280" />
            <Text style={styles.detailLabel}>{label}</Text>
        </View>
        <Text style={styles.detailValue}>{value}</Text>
    </View>
);
