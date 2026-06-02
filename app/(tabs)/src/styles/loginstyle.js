import {Platform, StyleSheet} from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f7f5ef",
        paddingHorizontal: 24,
        justifyContent: "center",
    },

    logoContainer: {
        alignSelf: "center",
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#0b1a5c",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24,
    },

    title: {
        textAlign: "center",
        fontSize: 24,
        fontWeight: "700",
        color: "#0b1a5c",
    },

    subtitle: {
        textAlign: "center",
        fontSize: 14,
        color: "#6b7280",
        marginTop: 6,
        marginBottom: 28,
    },

    label: {
        fontSize: 14,
        fontWeight: "500",
        color: "#374151",
        marginBottom: 6,
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 50,
        marginBottom: 16,
    },

    input: {
        flex: 1,
        marginLeft: 8,
        fontSize: 14,
        color: "#111827",
    },

    forgotContainer: {
        alignItems: "flex-end",
        marginBottom: 24,
    },

    forgotText: {
        fontSize: 13,
        color: "#0b1a5c",
        fontWeight: "500",
    },

    loginButton: {
        backgroundColor: "#0b1a5c",
        height: 52,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },

    loginText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },

    signupContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 24,
    },

    signupText: {
        fontSize: 13,
        color: "#6b7280",
    },

    signupLink: {
        fontSize: 13,
        color: "#0b1a5c",
        fontWeight: "600",
    },

    errorText: {
        color: "red",
        fontSize: 12,
        marginTop: -15,
        marginLeft: 5,
        marginBottom: 10,
    },
});
