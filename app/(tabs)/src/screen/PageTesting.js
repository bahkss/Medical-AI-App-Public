// PageTesting.js
import React, { useState } from "react";
import { View, Text, Button, StyleSheet, ScrollView } from "react-native";

export default function PageTesting() {
    // State variables
    const [similarCases, setSimilarCases] = useState(""); // JSON of cases
    const [aiReasoning, setAiReasoning] = useState("");   // AI reasoning from API
    const [loading, setLoading] = useState(false);       // Loading indicator

    const testAPI = async () => {
        setLoading(true);
        setSimilarCases("");
        setAiReasoning("");

        try {
            const response = await fetch("https://medical-ai-api-1.onrender.com/predict", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "my-secret-key" // must match FastAPI API_SECRET
                },
                body: JSON.stringify({
                    "fever": 1,
                    "cough": 1,
                    "fatigue": 1,
                    "headache": 1
                })
            });

            // Get raw text first to handle non-JSON errors
            const text = await response.text();

            try {
                const data = JSON.parse(text);
                setSimilarCases(JSON.stringify(data.similar_cases, null, 2));
                setAiReasoning(data.ai_reasoning);
            } catch {
                // If API returned HTML or invalid JSON
                setSimilarCases("");
                setAiReasoning("API did not return valid JSON:\n" + text);
            }
        } catch (error) {
            setSimilarCases("");
            setAiReasoning("Network or fetch error: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Button title="Test API" onPress={testAPI} />

            {loading && <Text style={styles.loading}>Loading...</Text>}

            <View style={styles.resultContainer}>
                <Text style={styles.title}>Similar Cases:</Text>
                <ScrollView style={styles.resultBox}>
                    <Text style={styles.result}>{similarCases}</Text>
                </ScrollView>
            </View>

            <View style={styles.resultContainer}>
                <Text style={styles.title}>AI Reasoning:</Text>
                <ScrollView style={styles.resultBox}>
                    <Text style={styles.result}>{aiReasoning}</Text>
                </ScrollView>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },
    loading: {
        marginTop: 10,
        fontSize: 16,
        fontStyle: "italic",
        color: "#555"
    },
    resultContainer: {
        marginTop: 20,
        width: "100%"
    },
    title: {
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 5
    },
    resultBox: {
        maxHeight: 200,
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        borderRadius: 5
    },
    result: {
        fontSize: 14,
        color: "#333"
    }
});