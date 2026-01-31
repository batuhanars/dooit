import { StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const newListButtonStyles = StyleSheet.create({
  newListButton: {
    backgroundColor: Colors.primary,
    flexDirection: "row",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  newListButtonText: {
    color: Colors.textInverted,
    fontSize: 16,
    fontWeight: "600",
  },
});
