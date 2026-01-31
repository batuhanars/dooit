import { Platform, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const todoFooterStyles = StyleSheet.create({
  addItemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  addItemIcon: {
    marginRight: 15,
  },
  addItemText: {
    fontSize: 18,
    color: Colors.gray,
  },
  labelSection: {
    marginTop: "auto",
    paddingTop: 40,
    paddingBottom: 20,
  },
  labelHeader: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: "row",
    paddingRight: 20,
    gap: 8,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 15,
    backgroundColor: "black",
    width: "100%",
    justifyContent: "center",
    marginTop: 40,
    ...Platform.select({
      ios: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  saveButtonText: {
    marginLeft: 5,
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
});
