import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../constants/colors";

type DooitLogoProps = {
  size?: "small" | "large" | "icon-only";
  color?: "black" | "white";
  backgroundColor?: "yellow" | "transparent";
};

export function DooitLogo({
  size = "large",
  color = "white",
  backgroundColor = "transparent",
}: DooitLogoProps) {
  const isSmall = size === "small";
  const isIconOnly = size === "icon-only";
  const textColor = color === "white" ? Colors.textInverted : Colors.text;
  const bgColor =
    backgroundColor === "yellow" ? Colors.cardYellow : "transparent";

  const logoBoxContent = (
    <View
      style={[
        styles.logoBox,
        isSmall
          ? styles.logoBoxSmall
          : isIconOnly
            ? styles.logoBoxIconOnly
            : styles.logoBoxLarge,
        {
          backgroundColor: bgColor,
          borderColor: bgColor === "transparent" ? textColor : "transparent",
        },
      ]}
    >
      <Ionicons
        name="checkmark"
        size={isSmall ? 16 : isIconOnly ? 32 : 40}
        color={textColor}
      />
    </View>
  );

  // Icon-only mode
  if (isIconOnly) {
    return logoBoxContent;
  }

  return (
    <View
      style={[
        styles.container,
        isSmall ? styles.containerHorizontal : styles.containerVertical,
      ]}
    >
      {logoBoxContent}
      <Text
        style={[
          styles.title,
          isSmall ? styles.titleSmall : styles.titleLarge,
          { color: textColor },
        ]}
      >
        Dooit
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  containerVertical: {
    flexDirection: "column",
  },
  containerHorizontal: {
    flexDirection: "row",
    gap: 10,
  },
  logoBox: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  logoBoxSmall: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1.5,
  },
  logoBoxLarge: {
    width: 80,
    height: 80,
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 2,
  },
  logoBoxIconOnly: {
    width: 60,
    height: 60,
    borderRadius: 12,
    borderWidth: 2,
  },
  title: {
    fontWeight: "bold",
  },
  titleSmall: {
    fontSize: 22,
  },
  titleLarge: {
    fontSize: 48,
  },
});
