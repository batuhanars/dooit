import { Platform, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const todoDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
  },
  deleteButton: {
    padding: 5,
  },
  pinButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 15,
    backgroundColor: Colors.background,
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
  pinButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pinButtonText: {
    color: Colors.text,
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "600",
  },
  pinButtonTextActive: {
    color: Colors.textInverted,
  },
  content: {
    paddingHorizontal: 25,
    paddingTop: 20,
    flexGrow: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 30,
  },
  todoList: {},
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: Colors.text,
    borderRadius: 6,
    marginRight: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: Colors.primary,
  },
  itemText: {
    fontSize: 18,
    color: Colors.text,
  },
  itemTextCompleted: {
    color: Colors.textSecondary,
    textDecorationLine: "line-through",
  },
});
