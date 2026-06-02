import {Platform, StyleSheet} from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 20,
    },

    /* Header */
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
    },
    headerTitle: {
        flex: 1,
        textAlign: "center",
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },

    /* Avatar */
    avatarSection: {
        alignItems: "center",
        marginVertical: 20,
    },
    avatarWrapper: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: "#F3F4F6",
        justifyContent: "center",
        alignItems: "center",
    },
    editIcon: {
        position: "absolute",
        bottom: 4,
        right: 4,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "#111827",
        justifyContent: "center",
        alignItems: "center",
    },
    name: {
        marginTop: 12,
        fontSize: 18,
        fontWeight: "600",
        color: "#111827",
    },
    userId: {
        fontSize: 13,
        color: "#6B7280",
        marginTop: 4,
    },

    /* Card */
    card: {
        backgroundColor: "#F9FAFB",
        borderRadius: 16,
        padding: 16,
        marginTop: 10,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: "600",
        marginBottom: 12,
        color: "#111827",
    },

    detailRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
    },
    detailLeft: {
        flexDirection: "row",
        alignItems: "center",
    },
    detailLabel: {
        marginLeft: 10,
        fontSize: 14,
        color: "#374151",
    },
    detailValue: {
        fontSize: 14,
        fontWeight: "500",
        color: "#111827",
    },

    /* Buttons */
    editBtn: {
        backgroundColor: "#111827",
        height: 48,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 24,
    },
    editBtnText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },

    logoutBtn: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 16,
    },
    logoutText: {
        marginLeft: 6,
        fontSize: 14,
        color: "#EF4444",
        fontWeight: "500",
    },
    // In editprofilestyle.js
    pickerContainer: {
        borderWidth: 1,
        borderColor: "#D1D5DB", // light gray, same as input border
        borderRadius: 8,
        marginVertical: 10,
        paddingHorizontal: 10,
        justifyContent: "center",
        height: 50, // same height as TextInput
        backgroundColor: "#fff",
    },

    picker: {
        color: "#1F2937", // text color
        width: "100%",
        height: "100%",
    },

    // Inside your userprofilestyle.js or relevant stylesheet
    detailInput: {
        flex: 1,                   // take remaining space in the row
        height: 40,                // enough for comfortable typing
        paddingHorizontal: 10,     // spacing inside input
        borderWidth: 1,            // light border
        borderColor: "#D1D5DB",   // gray-300
        borderRadius: 8,           // rounded corners
        fontSize: 16,              // readable text
        color: "#111827",          // dark text
        backgroundColor: "#F9FAFB", // light background
        marginLeft: 10,            // spacing from label/icon
    },
});
