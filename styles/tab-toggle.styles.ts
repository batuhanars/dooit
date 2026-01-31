import { StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const tabToggleStyles = StyleSheet.create({
  tabContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: Colors.accent,
    borderRadius: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textSecondary,
  },
  activeTabText: {
    color: Colors.textInverted,
  },
});
