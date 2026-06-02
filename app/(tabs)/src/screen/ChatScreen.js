import React, { useState, useRef, useEffect, useCallback } from "react";
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/chatbotstyle";
import { useFocusEffect } from "@react-navigation/native";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const API_KEY = process.env.EXPO_PUBLIC_BACKEND_KEY;

// 🔥 UNIQUE ID GENERATOR
const generateId = () =>
    Date.now().toString() + Math.random().toString(36).substring(2, 8);

// Local time helper
const getLocalTime = () =>
    new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

// Format message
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

// Render bold
const renderFormattedText = (text, isUser) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);

    return parts.map((part, index) => {
        const style = [
            styles.messageText,
            isUser ? styles.userText : styles.botText,
        ];

        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <Text key={index} style={[...style, { fontWeight: "bold" }]}>
                    {part.slice(2, -2)}
                </Text>
            );
        }

        return (
            <Text key={index} style={style}>
                {part}
            </Text>
        );
    });
};

export default function ChatScreen({ navigation }) {
    const [input, setInput] = useState("");
    const inputRef = useRef(null);
    const [lang, setLang] = useState(null);
    const [awaitingSymptoms, setAwaitingSymptoms] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // 🔥 NEW
    const [inputDisabled, setInputDisabled] = useState(false);

    const [messages, setMessages] = useState([
        {
            id: generateId(),
            sender: "bot",
            text:
                "Please choose your preferred language:\n" +
                "Sila pilih bahasa pilihan anda:\n\n" +
                "(Enter 1 or 2 / Masukkan 1 atau 2)\n\n" +
                "1. English\n" +
                "2. Bahasa Melayu",
            time: getLocalTime(),
        },
    ]);

    useFocusEffect(
        useCallback(() => {
            setMessages([
                {
                    id: generateId(),
                    sender: "bot",
                    text:
                        "Please choose your preferred language:\n" +
                        "Sila pilih bahasa pilihan anda:\n\n" +
                        "(Enter 1 or 2 / Masukkan 1 atau 2)\n\n" +
                        "1. English\n" +
                        "2. Bahasa Melayu",
                    time: getLocalTime(),
                },
            ]);

            setLang(null);
            setAwaitingSymptoms(false);
            setInput("");
            setInputDisabled(false); // 🔥 reset

        }, [])
    );

    useEffect(() => {
        const timer = setTimeout(() => {
            inputRef.current?.focus();
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    const sendMessage = async () => {
        if (!input.trim() || isLoading || inputDisabled) return;

        setIsLoading(true);

        const userText = input;

        const userMessage = {
            id: generateId(),
            sender: "user",
            text: userText,
            time: getLocalTime(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        // LANGUAGE
        if (!lang) {
            let selectedLang = null;

            if (userText === "1" || userText.toLowerCase().includes("english")) {
                selectedLang = "en";
            } else if (userText === "2" || userText.toLowerCase().includes("bahasa")) {
                selectedLang = "ms";
            }

            if (!selectedLang) {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: generateId(),
                        sender: "bot",
                        text:
                            "Please choose your preferred language:\n" +
                            "Sila pilih bahasa pilihan anda:\n\n" +
                            "(Enter 1 or 2 / Masukkan 1 atau 2)\n\n" +
                            "1. English\n" +
                            "2. Bahasa Melayu",
                        time: getLocalTime(),
                    },
                ]);

                setIsLoading(false);
                return;
            }

            setLang(selectedLang);
            setAwaitingSymptoms(true);

            setMessages((prev) => [
                ...prev,
                {
                    id: generateId(),
                    sender: "bot",
                    text:
                        selectedLang === "en"
                            ? "Please describe your symptoms."
                            : "Sila jelaskan simptom/gejala yang anda alami.",
                    time: getLocalTime(),
                },
            ]);

            setIsLoading(false);
            return;
        }

        // SEND TO API
        if (awaitingSymptoms) {
            const loadingId = generateId();

            const loadingMessage = {
                id: loadingId,
                sender: "bot",
                text: lang === "en"
                    ? "Generating responses"
                    : "Memuat naik respons",
                time: getLocalTime(),
            };

            setMessages(prev => [...prev, loadingMessage]);

            let dots = "";
            const interval = setInterval(() => {
                dots = dots.length < 4 ? dots + "." : "";

                setMessages(prev =>
                    prev.map(msg =>
                        msg.id === loadingId
                            ? {
                                ...msg,
                                text:
                                    (lang === "en"
                                        ? "Generating responses "
                                        : "Memuat naik respons ") + dots,
                            }
                            : msg
                    )
                );
            }, 500);

            try {
                const response = await fetch(`${API_URL}/chat`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "x-api-key": API_KEY,
                    },
                    body: JSON.stringify({
                        message: userText,
                        lang: lang,
                    }),
                });

                const data = await response.json();

                if (data.status === "ask_again") {
                    setMessages(prev => [
                        ...prev.filter(msg => msg.id !== loadingId),
                        {
                            id: generateId(),
                            sender: "bot",
                            text:
                                lang === "en"
                                    ? "⚠️ Seems like we couldn't found your symptom[s] in our database. Please re-enter your symptoms."
                                    : "⚠️ Nampaknya kami tidak berhasil mengenal pasti simptom/gejala anda. Sila taip semula simptom/gejala.",
                            time: getLocalTime(),
                        },
                    ]);
                } else {
                    setMessages(prev => [
                        ...prev.filter(msg => msg.id !== loadingId),
                        {
                            id: generateId(),
                            sender: "bot",
                            text: data.ai_reasoning,
                            time: getLocalTime(),
                        },
                    ]);

                    setAwaitingSymptoms(false);
                    setInputDisabled(true); // 🔥 disable input
                    inputRef.current?.blur();

                    // SAVE TO FIREBASE
                    if (auth.currentUser) {
                        const userRef = doc(
                            db,
                            "users",
                            auth.currentUser.uid,
                            "chatHistory",
                            generateId()
                        );

                        await setDoc(userRef, {
                            symptoms: userText,
                            ai_reasoning:
                                typeof data.ai_reasoning === "string"
                                    ? data.ai_reasoning
                                    : JSON.stringify(data.ai_reasoning),
                            lang: lang,
                            timestamp: new Date().toISOString()
                        });
                    }
                }

            } catch (error) {
                setMessages(prev => [
                    ...prev.filter(msg => msg.id !== loadingId),
                    {
                        id: generateId(),
                        sender: "bot",
                        text: lang === "en"
                            ? "Server busy. Try again later."
                            : "Pelayan sibuk. Cuba lagi nanti.",
                        time: getLocalTime(),
                    },
                ]);
            } finally {
                clearInterval(interval);
                setIsLoading(false);
            }
        }
    };

    const renderItem = ({ item }) => {
        const isUser = item.sender === "user" ? true : false;

        const alignmentStyle = isUser ? styles.userAlign : styles.botAlign;
        const bubbleStyle = isUser ? styles.userBubble : styles.botBubble;

        return (
            <View style={[styles.messageContainer, alignmentStyle]}>
                <View style={[styles.messageBubble, bubbleStyle]}>
                    <View>
                        {item.sender === "user" ? (
                            <Text style={[styles.messageText, styles.userText]}>
                                {item.text}
                            </Text>
                        ) : (
                            // 🤖 BOT MESSAGE → FORMATTED
                            formatMessage(item.text).map((block) => {
                                if (block.type === "bullet") {
                                    return (
                                        <View
                                            key={block.key}
                                            style={{ flexDirection: "row", marginBottom: 4 }}
                                        >
                                            <Text style={[styles.messageText, styles.botText]}>
                                                •{" "}
                                            </Text>

                                            <Text style={[styles.messageText, styles.botText]}>
                                                {renderFormattedText(block.content, false)}
                                            </Text>
                                        </View>
                                    );
                                }

                                return (
                                    <Text
                                        key={block.key}
                                        style={[styles.messageText, styles.botText]}
                                    >
                                        {renderFormattedText(block.content, false)}
                                    </Text>
                                );
                            })

                            )}
                    </View>
                </View>
                {item.time && <Text style={styles.timeText}>{item.time}</Text>}
            </View>
        );
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 20}
        >
            <View style={styles.container}>
                <StatusBar
                    translucent
                    backgroundColor="transparent"
                    barStyle="dark-content"
                />

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#1E3A8A" />
                    </TouchableOpacity>
                    <View style={styles.headerTitle}>
                        <Text style={styles.title}>Medical AI</Text>
                        <View style={styles.statusRow}>
                            <View style={styles.onlineDot} />
                            <Text style={styles.status}>Always active</Text>
                        </View>
                    </View>
                </View>

                <FlatList
                    data={messages}
                    extraData={messages} // 🔥 FIX
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.chatArea}
                />

                <View style={styles.inputContainer}>
                    <TextInput
                        ref={inputRef}
                        editable={!inputDisabled} // 🔥 disable
                        placeholder="Type a message..."
                        style={styles.input}
                        value={input}
                        onChangeText={setInput}
                        returnKeyType="send"
                        onSubmitEditing={() => {
                            if (!isLoading && !inputDisabled) sendMessage();
                        }}
                    />

                    <TouchableOpacity
                        style={[
                            styles.sendButton,
                            inputDisabled && { opacity: 0.5 }
                        ]}
                        onPress={sendMessage}
                        disabled={inputDisabled}
                    >
                        <Ionicons name="send" size={18} color="#fff" />
                    </TouchableOpacity>
                </View>

            </View>
        </KeyboardAvoidingView>
    );
}