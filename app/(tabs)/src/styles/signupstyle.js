import {Platform, StyleSheet} from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F4EC",
    },
    content: {
        padding: 24,
        paddingBottom: 40,
    },

    iconWrapper: {
        alignSelf: "center",
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#E0ECFF",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#1E3A8A",
        textAlign: "center",
    },
    subtitle: {
        fontSize: 14,
        color: "#6B7280",
        textAlign: "center",
        marginTop: 6,
        marginBottom: 28,
    },

    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#1F2937",
        marginBottom: 8,
    },

    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 52,
        marginBottom: 18,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 14,
        color: "#111827",
    },

    genderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 18,
    },
    genderCard: {
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: "center",
        marginHorizontal: 6,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    genderActive: {
        borderColor: "#1E3A8A",
        backgroundColor: "#F0F6FF",
    },
    genderText: {
        marginTop: 6,
        fontSize: 14,
        fontWeight: "500",
        color: "#111827",
    },

    weightRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 26,
    },
    unitBox: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: 80,
        height: 52,
        backgroundColor: "#fff",
        borderRadius: 14,
        paddingHorizontal: 12,
        marginLeft: 10,
    },
    unitText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
    },

    signUpBtn: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0F256E",
        height: 56,
        borderRadius: 28,
        marginTop: 6,
    },
    signUpText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        marginRight: 8,
    },

    footerText: {
        fontSize: 12,
        color: "#6B7280",
        textAlign: "center",
        marginTop: 16,
    },
    link: {
        color: "#2563EB",
        fontWeight: "500",
    },
    errorText: {
        color: "red",
        fontSize: 12,
        marginTop: -15,
        marginLeft: 5,
        marginBottom: 10,
    },
});
