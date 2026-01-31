import { StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const onboardingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  logoContainer: {
    marginBottom: 40,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 100,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.accent,
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    position: "absolute",
    bottom: 50,
    width: "100%",
    paddingHorizontal: 30,
  },
  button: {
    backgroundColor: Colors.background,
    paddingVertical: 18,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: "600",
  },
});
