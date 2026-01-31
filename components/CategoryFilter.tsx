import React from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  View,
} from "react-native";
import { Colors } from "../constants/colors";
import { Label } from "../libs/types";

export type FilterType = "all" | Label;

type CategoryFilterProps = {
  activeFilter: FilterType;
  onSelectFilter: (filter: FilterType) => void;
};

export function CategoryFilter({
  activeFilter,
  onSelectFilter,
}: CategoryFilterProps) {
  const categories: FilterType[] = ["all", "Kişisel", "İş", "Finans", "Diğer"];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((cat) => {
          const isActive = activeFilter === cat;
          const isAll = cat === "all";

          // Determine styles based on active state and category type
          let backgroundColor = isActive ? Colors.primary : "#fff";
          const textColor = isActive ? "#fff" : Colors.textSecondary;

          if (!isActive && !isAll) {
            // Use category specific colors for inactive state (optional, or just keep white)
            // Currently keeping white for cleaner look, but could use soft pastels
          }

          return (
            <TouchableOpacity
              key={cat}
              onPress={() => onSelectFilter(cat)}
              style={[
                styles.chip,
                {
                  backgroundColor,
                  borderColor: isActive ? Colors.primary : Colors.border,
                },
              ]}
            >
              <Text style={[styles.text, { color: textColor }]}>
                {isAll ? "Tümü" : cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    marginTop: 5,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    // Shadow for depth
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
  },
});
