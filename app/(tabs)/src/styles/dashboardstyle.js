import {Platform, StyleSheet} from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F4EC",
    },
    content: {
        padding: 20,
        paddingBottom: 100,
    },

    /* Header */
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24,
    },
    greeting: {
        color: "#6B7280",
        fontSize: 14,
    },
    username: {
        fontSize: 22,
        fontWeight: "700",
        color: "#1E3A8A",
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#F5CBA7",
        justifyContent: "center",
        alignItems: "center",
    },

    /* New Chat */
    newChatCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#0F256E",
        padding: 16,
        borderRadius: 16,
        marginBottom: 28,
    },
    newChatIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: "#E0ECFF",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    newChatTitle: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    newChatSubtitle: {
        color: "#CBD5E1",
        fontSize: 13,
        marginTop: 2,
    },

    /* Section */
    recentHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#1F2937",
    },
    seeAll: {
        fontSize: 14,
        color: "#2563EB",
    },

    /* Chat Card */

    /* Bottom Tab */
    bottomTab: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        backgroundColor: "#fff",
        flexDirection: "row",
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
    },
    tabItem: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    tabItemActive: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    tabText: {
        fontSize: 12,
        color: "#9CA3AF",
        marginTop: 4,
    },
    tabTextActive: {
        fontSize: 12,
        color: "#1E3A8A",
        marginTop: 4,
        fontWeight: "600",
    },
    chatCard: {
        flexDirection: "row",
        padding: 14,
        borderRadius: 12,
        backgroundColor: "#fff",
        marginBottom: 12,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    chatIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },
    chatTitle: { fontWeight: "bold", fontSize: 16, color: "#111" },
    chatSubtitle: { color: "#555", fontSize: 14, marginTop: 2 },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        paddingHorizontal: 20,
    },
    modalContent: {
        backgroundColor: "#fff",
        borderRadius: 16,
        maxHeight: "80%",
        padding: 20,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    modalTitle: { fontWeight: "bold", fontSize: 18, color: "#111" },
    modalText: { fontSize: 16, color: "#333", lineHeight: 22 },
});
