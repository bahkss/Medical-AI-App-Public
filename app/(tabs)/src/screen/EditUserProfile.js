import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/userprofilestyle";
import { auth, db } from "../firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Picker } from "@react-native-picker/picker";

export default function EditUserProfileScreen({ navigation }) {
    const user = auth.currentUser;
    const email = user?.email;
    const username = email?.split("@")[0];

    const formattedName = username
        ? username.charAt(0).toUpperCase() + username.slice(1)
        : "User";

    const [age, setAge] = useState("");
    const [weight, setWeight] = useState("");
    const [gender, setGender] = useState("");


    useEffect(() => {
        const fetchUserProfile = async () => {
            if (!user) return;

            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                setAge(data.age?.toString() || "");
                setWeight(data.weight?.toString() || "");
                setGender(data.gender || "male");
            } else {
                console.log("No user profile found!");
            }
        };

        fetchUserProfile();
    }, []);

    const handleConfirmEdit = async () => {
        try {
            const docRef = doc(db, "users", user.uid);
            await setDoc(
                docRef,
                {
                    age,
                    weight,
                    gender,
                },
                { merge: true } // ✅ keep other fields
            );
            alert("Profile updated successfully!");
            navigation.navigate("Profile");

        } catch (error) {
            console.log("Update error:", error);
            alert("Failed to update profile. Try again.");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { marginTop: 20 }]}>
                <TouchableOpacity onPress={() => navigation?.goBack()}>
                    <Ionicons name="chevron-back" size={22} color="#1F2937" />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Edit Profile</Text>
                <View style={{ width: 22 }} />
            </View>

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    {/* Avatar */}
                    <View style={styles.avatarSection}>
                        <View style={styles.avatarWrapper}>
                            <Ionicons name="person" size={42} color="#1E3A8A" />
                        </View>
                        <Text style={styles.name}>{formattedName}</Text>
                    </View>

                    {/* Personal Details */}
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Personal Details</Text>

                        {/* Age */}
                        <DetailRow>
                            <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                            <Text style={styles.detailLabel}>Age</Text>
                            <TextInput
                                style={[styles.detailInput,{marginLeft:32}]}
                                value={age}
                                keyboardType="numeric"
                                onChangeText={setAge}
                                placeholder="Age"
                            />
                        </DetailRow>

                        {/* Gender */}
                        <DetailRow>
                            <Ionicons name="male-female-outline" size={18} color="#6B7280" />
                            <Text style={styles.detailLabel}>Gender</Text>
                            <View style={[styles.pickerContainer,{flex:2,marginLeft:12, backgroundColor: "#F9FAFB"}]}>
                                <Picker
                                    selectedValue={gender}
                                    onValueChange={(itemValue) => setGender(itemValue)}
                                    style={[styles.picker,{}]}
                                >
                                    <Picker.Item label="Male" value="male" />
                                    <Picker.Item label="Female" value="female" />
                                </Picker>
                            </View>
                        </DetailRow>

                        {/* Weight */}
                        <DetailRow>
                            <Ionicons name="barbell-outline" size={18} color="#6B7280" />
                            <Text style={styles.detailLabel}>Weight</Text>
                            <TextInput
                                style={[styles.detailInput,{paddingHorizontal: 10,marginLeft:12,}]}
                                value={weight}
                                keyboardType="numeric"
                                onChangeText={setWeight}
                                placeholder="Weight in kg"
                            />
                        </DetailRow>

                        {/* Email */}
                        <DetailRow>
                            <Ionicons name="mail-outline" size={18} color="#6B7280" />
                            <Text style={[styles.detailLabel,{flex:1}]}>Email</Text>
                            <Text style={[styles.detailValue,{}]}>{email}</Text>
                        </DetailRow>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>



            {/* Confirm Edit Button */}
            <TouchableOpacity style={[styles.editBtn,{marginBottom:250}]} onPress={handleConfirmEdit}>
                <Text style={styles.editBtnText}>Confirm Edit</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

/* DetailRow Component */
const DetailRow = ({ children }) => (
    <View style={styles.detailRow}>{children}</View>
);