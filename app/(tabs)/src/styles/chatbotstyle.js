import {Platform, StyleSheet} from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F4F5",
        paddingTop: Platform.OS === "android" ? 30 : 50, // ✅ space for status bar
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        paddingBottom: 14,
        paddingTop: 10,
        backgroundColor: "transparent", // ✅ transparent header
    },
    headerTitle: {
        flex: 1,
        marginLeft: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1E3A8A",
    },
    statusRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 2,
    },
    onlineDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#22C55E",
        marginRight: 6,
    },
    status: {
        fontSize: 12,
        color: "#6B7280",
    },

    /* Chat area */
    chatArea: {
        padding: 16,
    },

    messageContainer: {
        marginBottom: 14,
        maxWidth: "75%",
    },
    botAlign: {
        alignSelf: "flex-start",
    },
    userAlign: {
        alignSelf: "flex-end",
    },

    messageBubble: {
        padding: 12,
        borderRadius: 16,
    },
    botBubble: {
        backgroundColor: "#0F172A",
        borderTopLeftRadius: 4,
    },
    userBubble: {
        backgroundColor: "#93C5FD",
        borderTopRightRadius: 4,
    },

    messageText: {
        fontSize: 14,
        lineHeight: 20,
    },
    botText: {
        color: "#FFFFFF",
    },
    userText: {
        color: "#0F172A",
    },

    timeText: {
        fontSize: 10,
        color: "#9CA3AF",
        marginTop: 4,
        alignSelf: "flex-end",
    },

    /* Input */
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        backgroundColor: "#FFFFFF",
    },
    input: {
        flex: 1,
        backgroundColor: "#F1F5F9",
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 8,
        fontSize: 14,
    },
    sendButton: {
        marginLeft: 10,
        backgroundColor: "#1E3A8A",
        width: 38,
        height: 38,
        borderRadius: 19,
        justifyContent: "center",
        alignItems: "center",
    },

});
