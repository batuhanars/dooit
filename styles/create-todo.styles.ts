import { Platform, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const createTodoStyles = StyleSheet.create({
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
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "600",
  },
  pinButtonTextActive: {
    color: Colors.textInverted,
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 20,
    flexGrow: 1,
  },
  titleInput: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 30,
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  checkbox: {
    marginRight: 15,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: Colors.primary,
  },
  todoInput: {
    fontSize: 18,
    color: Colors.text,
    flex: 1,
  },
});
