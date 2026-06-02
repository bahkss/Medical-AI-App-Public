import React, {useState, useEffect, useCallback} from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    ScrollView, FlatList, Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/dashboardstyle";
import { db, auth } from "../firebaseConfig";
import { collection, query, orderBy, limit, getDocs, deleteDoc, doc } from "firebase/firestore";
import {useFocusEffect} from "@react-navigation/native";


export default function DashboardScreen({ navigation, setIsLoggedIn }) {
    const user = auth.currentUser;
    const email = user?.email;
    const username = email?.split("@")[0];

    const formattedName = username
        ? username.charAt(0).toUpperCase() + username.slice(1)
        : "User";

    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    useFocusEffect(
        useCallback(() => {
            const fetchChats = async () => {
                if (!auth.currentUser) return;

                const chatRef = collection(db, "users", auth.currentUser.uid, "chatHistory");
                const q = query(chatRef, orderBy("timestamp", "desc"));
                const snapshot = await getDocs(q);

                let chatList = snapshot.docs.map(docSnap => ({
                    id: docSnap.id,
                    ...docSnap.data(),
                }));

                // Delete older chats if more than 3
                if (chatList.length > 3) {
                    const extraChats = chatList.slice(3);
                    extraChats.forEach(async (chat) => {
                        await deleteDoc(doc(chatRef, chat.id));
                    });
                    chatList = chatList.slice(0, 3);
                }

                setChats(chatList);
            };

            fetchChats();
        }, [])
    );

    const openChat = (chat) => {
        setSelectedChat(chat);
        setModalVisible(true);
    };

// Reuse your existing helpers
    const formatMessage = (text) => {
        if (!text) return [];

        const lines = text.split("\n");

        return lines.map((line, index) => {
            if (line.trim().startsWith("* ")) {
                return {
                    type: "bullet",
                    content: line.replace("* ", ""),
                    key: index.toString(),
                };
            }
            return {
                type: "text",
                content: line,
                key: index.toString(),
            };
        });
    };

    const renderFormattedText = (text) => {
        const parts = text.split(/(\*\*.*?\*\*)/g);

        return parts.map((part, index) => {
            if (part.startsWith("**") && part.endsWith("**")) {
                return (
                    <Text key={index} style={{ fontWeight: "bold", fontSize: 16, color: "#333" }}>
                        {part.slice(2, -2)}
                    </Text>
                );
            }
            return (
                <Text key={index} style={{ fontSize: 16, color: "#333" }}>
                    {part}
                </Text>
            );
        });
    };



    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                {/* Header */}
                <View style={[styles.header,{marginTop:20}]}>
                    <View>
                        <Text style={styles.greeting}>
                            Welcome,
                        </Text>

                        <Text style={styles.username}>{formattedName}</Text>
                    </View>

                    <TouchableOpacity
                        style={styles.avatar}
                        onPress={() => navigation.navigate("Profile")}
                    >
                        <Ionicons name="person-outline" size={22} color="#fff" />
                    </TouchableOpacity>
                </View>

                {/* New Chat Card */}
                <TouchableOpacity
                    style={styles.newChatCard}
                    onPress={() => navigation.navigate("Chat")}
                >
                    <View style={styles.newChatIcon}>
                        <Ionicons name="add" size={20} color="#1E3A8A" />
                    </View>

                    <View style={{ flex: 1 }}>
                        <Text style={styles.newChatTitle}>New Chat</Text>
                        <Text style={styles.newChatSubtitle}>
                            Start a new symptom diagnosis
                        </Text>
                    </View>

                    <Ionicons name="arrow-forward" size={20} color="#fff" />
                </TouchableOpacity>

                {/* Recent Chat Header */}
                <View style={styles.recentHeader}>
                    <Text style={styles.sectionTitle}>Recent Chat</Text>

                </View>

                {/* Recent Chat Card 1 */}
                <View style={{ }}>
                    <FlatList
                        data={chats}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.chatCard}
                                onPress={() => openChat(item)}
                            >
                                <View style={[styles.chatIcon, { backgroundColor: "#E0ECFF" }]}>
                                    <Ionicons name="chatbubble" size={20} color="#3B82F6" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.chatTitle}>{item.symptoms?.substring(0, 30)}...</Text>
                                    <Text style={styles.chatSubtitle}>
                                        {item.ai_reasoning?.substring(0, 30)}...
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        )}
                    />

                    {/* Modal for AI reasoning */}
                    <Modal
                        visible={modalVisible}
                        transparent
                        animationType="slide"
                        onRequestClose={() => setModalVisible(false)}
                    >
                        <View style={styles.modalOverlay}>
                            <View style={styles.modalContent}>
                                <View style={styles.modalHeader}>
                                    <Text style={styles.modalTitle}>Medical AI</Text>
                                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                                        <Ionicons name="close-circle" size={28} color="#3B82F6" />
                                    </TouchableOpacity>
                                </View>

                                    <ScrollView style={{ marginTop: 12 }}>
                                        {formatMessage(selectedChat?.ai_reasoning).map((block) => {
                                            if (block.type === "bullet") {
                                                return (
                                                    <View
                                                        key={block.key}
                                                        style={{ flexDirection: "row", marginBottom: 6 }}
                                                    >
                                                        <Text style={{ fontSize: 16, color: "#333" }}>• </Text>
                                                        <Text style={{ flex: 1 }}>
                                                            {renderFormattedText(block.content)}
                                                        </Text>
                                                    </View>
                                                );
                                            }
                                            return (
                                                <Text key={block.key} style={{ marginBottom: 6 }}>
                                                    {renderFormattedText(block.content)}
                                                </Text>
                                            );
                                        })}
                                    </ScrollView>

                            </View>
                        </View>
                    </Modal>
                </View>


            </ScrollView>

            {/* Bottom Tab */}
            <View style={styles.bottomTab}>
                <TouchableOpacity
                    style={styles.tabItem}
                    onPress={() => navigation.navigate("Chat")}
                >
                    <Ionicons name="chatbubble" size={20} color="#9CA3AF" />
                    <Text style={styles.tabText}>Chats</Text>
                </TouchableOpacity>

                {/* Profile Tab */}
                <TouchableOpacity
                    style={styles.tabItem}
                    onPress={() => navigation.navigate("Profile")}
                >
                    <Ionicons name="person-outline" size={20} color="#9CA3AF" />
                    <Text style={styles.tabText}>Profile</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
